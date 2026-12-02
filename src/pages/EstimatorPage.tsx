import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import EstimatorProgress from '@/components/estimator/EstimatorProgress';
import WelcomeStep from '@/components/estimator/steps/WelcomeStep';
import PropertyStep from '@/components/estimator/steps/PropertyStep';
import LocationStep from '@/components/estimator/steps/LocationStep';
import RoomStep from '@/components/estimator/steps/RoomStep';
import ProductSelectionStep from '@/components/estimator/steps/ProductSelectionStep';
import WindowDetailsStep from '@/components/estimator/steps/WindowDetailsStep';
import MaterialStep from '@/components/estimator/steps/MaterialStep';
import MotorisationStep from '@/components/estimator/steps/MotorisationStep';
import PhotoUploadStep from '@/components/estimator/steps/PhotoUploadStep';
import ContactStep from '@/components/estimator/steps/ContactStep';
import ResultsStep from '@/components/estimator/steps/ResultsStep';
import { useEstimatorState } from '@/hooks/useEstimatorState';
import { calculateProjectEstimate, type LineItemEstimate } from '@/utils/estimatorPricing';
import { calculateLeadScore, isHighIntent, generateTags } from '@/utils/estimatorScoring';
import { supabase } from '@/integrations/supabase/client';
import { requestGuestUploads, submitEstimatorLead } from '@/lib/guestSubmissions.functions';
import { useToast } from '@/hooks/use-toast';
import { trackLeadSubmission } from '@/lib/trackLead';

const EstimatorPage = () => {
  const { state, updateState, currentStep, nextStep, prevStep, goToStep, resetEstimator, totalSteps } = useEstimatorState();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [estimate, setEstimate] = useState<ReturnType<typeof calculateProjectEstimate> | null>(null);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    // Generate a UUID client-side so we don't need to SELECT the inserted row
    // (reads are admin-only, but anonymous inserts are allowed for lead capture).
    const generateUuid = () => {
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      // RFC 4122 v4
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    };

    try {
      // Calculate estimate
      const result = calculateProjectEstimate(state.lineItems);
      setEstimate(result);

      // Calculate lead score & tags
      const hasExternalProducts = state.selectedProducts.some((id) =>
        ['awnings', 'alfresco-zip-screens', 'external-venetians', 'external-roof-systems', 'folding-arm-awnings'].includes(id)
      );

      const scoringInput = {
        timeline: state.timeline,
        windowCount: state.windowCount,
        motorisationInterest: state.motorisationPreference !== 'manual' && state.motorisationPreference !== '',
        hasExternalProducts,
        hasPhotos: state.photoFiles.length > 0,
        totalEstimateHigh: result.totalHigh,
        contactComplete: !!(state.firstName && state.lastName && state.mobile && state.email && state.address),
        priorities: state.priorities,
      };

      const leadScore = calculateLeadScore(scoringInput);
      const tags = generateTags({
        ...scoringInput,
        products: state.selectedProducts,
        inServiceArea: state.inServiceArea !== false,
      });

      const leadId = generateUuid();

      // Upload photos if any (best-effort; failures won't block showing the estimate)
      if (state.photoFiles.length > 0) {
        try {
          const { uploads } = await requestGuestUploads({
            data: { bucket: 'estimator-photos', folder: leadId, files: state.photoFiles.slice(0, 10).map((f) => ({ name: f.name })) },
          });
          await Promise.all(uploads.map((u, i) =>
            supabase.storage.from('estimator-photos').uploadToSignedUrl(u.path, u.token, state.photoFiles[i]!)));
        } catch (photoError) {
          console.warn('Estimator photo upload failed:', photoError);
        }
      }

      // Save lead to database (no .select() to avoid read-permission errors)
      const leadRow = {
        id: leadId,
        property_type: state.propertyType,
        project_type: state.projectType,
        window_count: state.windowCount,
        suburb: state.suburb,
        postcode: state.postcode,
        state: state.state,
        in_service_area: state.inServiceArea !== false,
        rooms: state.rooms,
        selection_mode: state.selectionMode,
        priorities: state.priorities,
        recommended_products: state.recommendedProducts,
        first_name: state.firstName,
        last_name: state.lastName,
        mobile: state.mobile,
        email: state.email,
        address: state.address,
        contact_suburb: state.contactSuburb || state.suburb,
        contact_postcode: state.contactPostcode || state.postcode,
        preferred_contact: state.preferredContact,
        best_time: state.bestTime,
        timeline: state.timeline,
        notes: state.notes,
        consent: state.consent,
        estimate_low: result.totalLow,
        estimate_high: result.totalHigh,
        lead_score: leadScore,
        tags,
        motorisation_interest: state.motorisationPreference !== 'manual' && state.motorisationPreference !== '',
      };

      {
        const lineItemsToInsert = result.lineItems.map((item) => ({
          lead_id: leadId,
          area_name: item.areaName,
          product_type: item.productType,
          width_mm: item.widthMm,
          height_mm: item.heightMm,
          mount_type: item.mountType,
          access_difficulty: item.accessDifficulty,
          window_shape: item.windowShape,
          quantity: item.quantity,
          material_type: item.materialType,
          fabric_tier: item.fabricTier,
          motorised: item.motorised,
          estimate_low: item.totalLow,
          estimate_high: item.totalHigh,
        }));

        await submitEstimatorLead({ data: { lead: leadRow, lineItems: lineItemsToInsert.map(({ lead_id: _l, ...rest }) => rest) } });
      }

      trackLeadSubmission({ formName: 'estimator_lead' });

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'form_submission',
        form_name: 'estimator_lead',
        form_location: window.location.pathname,
      });

      // Move to results step
      nextStep();
    } catch (error) {
      console.error('Error submitting estimate:', error);
      toast({
        title: 'Something went wrong',
        description: 'Please try again or contact us directly.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep onNext={nextStep} />;
      case 1:
        return <PropertyStep state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />;
      case 2:
        return <LocationStep state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />;
      case 3:
        return <RoomStep state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />;
      case 4:
        return <ProductSelectionStep state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />;
      case 5:
        return <WindowDetailsStep state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />;
      case 6:
        return <MaterialStep state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />;
      case 7:
        return <MotorisationStep state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />;
      case 8:
        return <PhotoUploadStep state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />;
      case 9:
        return <ContactStep state={state} updateState={updateState} onSubmit={handleSubmit} onBack={prevStep} isSubmitting={isSubmitting} />;
      case 10:
        return estimate ? (
          <ResultsStep
            firstName={state.firstName}
            totalLow={estimate.totalLow}
            totalHigh={estimate.totalHigh}
            lineItems={estimate.lineItems}
            discountPercent={estimate.discountPercent}
            totalWindows={estimate.totalWindows}
            motorisationInterest={state.motorisationPreference !== 'manual'}
            products={state.selectedProducts}
            rooms={state.rooms}
            propertyType={state.propertyType}
            motorisation={state.motorisationPreference}
            priorities={state.priorities}
            onReset={() => {
              resetEstimator();
              setEstimate(null);
            }}
          />
        ) : null;
      default:
        return null;
    }
  };

  useEffect(() => {
  }, []);

  return (
    <Layout>

      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
          <EstimatorProgress currentStep={currentStep} totalSteps={totalSteps} />

          <AnimatePresence mode="wait">
            <div key={currentStep}>
              {renderStep()}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
};

export default EstimatorPage;
