import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROPERTY_TYPES, PROJECT_TYPES, WINDOW_COUNTS } from '@/data/estimatorConfig';
import type { EstimatorState } from '@/hooks/useEstimatorState';
import { cn } from '@/lib/utils';

interface PropertyStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const SelectionGrid = ({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) => (
  <div className="mb-8">
    <h3 className="font-cormorant text-xl font-medium text-foreground mb-4">{label}</h3>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={cn(
            'px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200',
            value === opt
              ? 'border-primary bg-primary text-primary-foreground shadow-md'
              : 'border-border bg-card text-foreground hover:border-accent hover:shadow-sm'
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

const PropertyStep = ({ state, updateState, onNext, onBack }: PropertyStepProps) => {
  const canProceed = state.propertyType && state.projectType && state.windowCount;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
        Tell Us About Your Property
      </h2>
      <p className="text-muted-foreground mb-8">Help us understand your project so we can tailor your estimate.</p>

      <SelectionGrid
        label="What type of property is this?"
        options={PROPERTY_TYPES}
        value={state.propertyType}
        onChange={(v) => updateState({ propertyType: v })}
      />

      <SelectionGrid
        label="Is this a new project or existing property?"
        options={PROJECT_TYPES}
        value={state.projectType}
        onChange={(v) => updateState({ projectType: v })}
      />

      <SelectionGrid
        label="How many windows or openings need coverings?"
        options={WINDOW_COUNTS}
        value={state.windowCount}
        onChange={(v) => updateState({ windowCount: v })}
      />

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

export default PropertyStep;
