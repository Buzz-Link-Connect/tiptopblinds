import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, ArrowRight, User } from 'lucide-react';
import { TIMELINES, CONTACT_METHODS } from '@/data/estimatorConfig';
import type { EstimatorState } from '@/hooks/useEstimatorState';
import { cn } from '@/lib/utils';

interface ContactStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

const ContactStep = ({ state, updateState, onSubmit, onBack, isSubmitting }: ContactStepProps) => {
  const canSubmit =
    state.firstName.trim() &&
    state.lastName.trim() &&
    state.mobile.trim() &&
    state.email.trim() &&
    (state.contactSuburb?.trim() || state.suburb?.trim()) &&
    state.consent;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-2">
        <User className="w-6 h-6 text-accent" />
        <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground">
          Your Details
        </h2>
      </div>
      <p className="text-muted-foreground mb-8">
        Enter your contact details to receive your personalised estimate. A Tip Top Blinds consultant will follow up to confirm your exact quote.
      </p>

      <div className="space-y-5">
        {/* Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName" className="text-sm font-medium">First Name *</Label>
            <Input
              id="firstName"
              value={state.firstName}
              onChange={(e) => updateState({ firstName: e.target.value })}
              className="mt-1.5"
              placeholder="John"
            />
          </div>
          <div>
            <Label htmlFor="lastName" className="text-sm font-medium">Last Name *</Label>
            <Input
              id="lastName"
              value={state.lastName}
              onChange={(e) => updateState({ lastName: e.target.value })}
              className="mt-1.5"
              placeholder="Smith"
            />
          </div>
        </div>

        {/* Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="mobile" className="text-sm font-medium">Mobile *</Label>
            <Input
              id="mobile"
              type="tel"
              value={state.mobile}
              onChange={(e) => updateState({ mobile: e.target.value })}
              className="mt-1.5"
              placeholder="0400 000 000"
            />
          </div>
          <div>
            <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
            <Input
              id="email"
              type="email"
              value={state.email}
              onChange={(e) => updateState({ email: e.target.value })}
              className="mt-1.5"
              placeholder="john@example.com"
            />
          </div>
        </div>

        {/* Suburb & Postcode */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="contactSuburb" className="text-sm font-medium">Suburb *</Label>
            <Input
              id="contactSuburb"
              value={state.contactSuburb || state.suburb}
              onChange={(e) => updateState({ contactSuburb: e.target.value })}
              className="mt-1.5"
              placeholder="e.g. Richmond"
            />
          </div>
          <div>
            <Label htmlFor="contactPostcode" className="text-sm font-medium">Postcode</Label>
            <Input
              id="contactPostcode"
              value={state.contactPostcode || state.postcode}
              onChange={(e) => updateState({ contactPostcode: e.target.value })}
              className="mt-1.5"
            />
          </div>
        </div>

        {/* Address (optional) */}
        <div>
          <Label htmlFor="address" className="text-sm font-medium">Address <span className="text-muted-foreground font-normal">(optional)</span></Label>
          <Input
            id="address"
            value={state.address}
            onChange={(e) => updateState({ address: e.target.value })}
            className="mt-1.5"
            placeholder="123 Main Street"
          />
        </div>

        {/* Preferences */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Preferred Contact Method</Label>
          <div className="flex gap-2">
            {CONTACT_METHODS.map((method) => (
              <button
                key={method}
                onClick={() => updateState({ preferredContact: method })}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium border transition-all',
                  state.preferredContact === method
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:border-accent'
                )}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium mb-2 block">Timeline</Label>
          <div className="flex flex-wrap gap-2">
            {TIMELINES.map((t) => (
              <button
                key={t}
                onClick={() => updateState({ timeline: t })}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium border transition-all',
                  state.timeline === t
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:border-accent'
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <Label htmlFor="notes" className="text-sm font-medium">Additional Notes</Label>
          <Textarea
            id="notes"
            value={state.notes}
            onChange={(e) => updateState({ notes: e.target.value })}
            className="mt-1.5"
            placeholder="Any special requirements, colours, or questions..."
            rows={3}
          />
        </div>

        {/* Consent */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-muted">
          <Checkbox
            id="consent"
            checked={state.consent}
            onCheckedChange={(checked) => updateState({ consent: checked === true })}
            className="mt-0.5"
          />
          <label htmlFor="consent" className="text-xs text-muted-foreground cursor-pointer">
            I consent to Tip Top Blinds contacting me regarding my estimate. I understand this is an indicative estimate only and final pricing will be confirmed after a free measure and consultation. My data will be handled in accordance with the privacy policy.
          </label>
        </div>

        {/* Honeypot fields for bot protection */}
        <div className="hidden" aria-hidden="true">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="flex justify-between mt-10">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 w-4 h-4" /> Back
        </Button>
        <Button onClick={onSubmit} disabled={!canSubmit || isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Get My Estimate'}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default ContactStep;
