import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, AlertTriangle, MapPin } from 'lucide-react';
import { isInServiceArea } from '@/data/estimatorConfig';
import type { EstimatorState } from '@/hooks/useEstimatorState';

interface LocationStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const LocationStep = ({ state, updateState, onNext, onBack }: LocationStepProps) => {
  const handlePostcodeChange = (postcode: string) => {
    // Only digits, max 4
    const clean = postcode.replace(/\D/g, '').slice(0, 4);
    const inArea = clean.length === 4 ? isInServiceArea(clean) : null;
    updateState({ postcode: clean, inServiceArea: inArea });
  };

  const canProceed = state.suburb.trim() && state.postcode.length === 4;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-lg mx-auto"
    >
      <div className="flex items-center gap-3 mb-2">
        <MapPin className="w-6 h-6 text-accent" />
        <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground">
          Your Location
        </h2>
      </div>
      <p className="text-muted-foreground mb-8">
        We'll check if you're within our service area and tailor recommendations to your region.
      </p>

      <div className="space-y-5">
        <div>
          <Label htmlFor="suburb" className="text-sm font-medium">Suburb</Label>
          <Input
            id="suburb"
            placeholder="e.g. Clayton"
            value={state.suburb}
            onChange={(e) => updateState({ suburb: e.target.value })}
            className="mt-1.5"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="postcode" className="text-sm font-medium">Postcode</Label>
            <Input
              id="postcode"
              placeholder="e.g. 3168"
              value={state.postcode}
              onChange={(e) => handlePostcodeChange(e.target.value)}
              className="mt-1.5"
              inputMode="numeric"
            />
          </div>
          <div>
            <Label htmlFor="state" className="text-sm font-medium">State</Label>
            <Input
              id="state"
              value={state.state}
              onChange={(e) => updateState({ state: e.target.value })}
              className="mt-1.5"
              placeholder="VIC"
            />
          </div>
        </div>
      </div>

      {/* Out of service area message */}
      {state.inServiceArea === false && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-4 rounded-lg bg-secondary border border-border"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Outside Standard Service Area
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Tip Top Blinds currently services Melbourne and surrounding areas. Submit your
                details and our team will confirm if we can assist with your project.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {state.inServiceArea === true && state.postcode.length === 4 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-700 flex items-center gap-2"
        >
          <MapPin className="w-4 h-4" />
          Great — you're within our service area!
        </motion.div>
      )}

      <div className="flex justify-between mt-10">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 w-4 h-4" /> Back
        </Button>
        <Button onClick={onNext} disabled={!canProceed}>
          Continue <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default LocationStep;
