import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Zap, Shield, Maximize2, Smartphone } from 'lucide-react';
import type { EstimatorState } from '@/hooks/useEstimatorState';
import { getProductById } from '@/data/estimatorConfig';
import { cn } from '@/lib/utils';

interface MotorisationStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const benefits = [
  { icon: Zap, label: 'Convenience', desc: 'One-touch operation or scheduled automation' },
  { icon: Shield, label: 'Child Safety', desc: 'No dangling cords for a safer home' },
  { icon: Maximize2, label: 'Large Windows', desc: 'Effortless control of heavy or wide coverings' },
  { icon: Smartphone, label: 'Smart Home', desc: 'Integrate with Google Home, Alexa & Apple' },
];

const options = [
  { value: 'manual' as const, label: 'Manual', desc: 'Standard cord or chain operation' },
  { value: 'motorised' as const, label: 'Motorised Remote', desc: 'Remote control operation (+$250–$900 per opening)' },
  { value: 'smart' as const, label: 'Smart Home Control', desc: 'App, voice & automated schedules (+$250–$900 per opening)' },
];

const MotorisationStep = ({ state, updateState, onNext, onBack }: MotorisationStepProps) => {
  // Check if any selected products support motorisation
  const hasMotorProducts = state.selectedProducts.some((id) => {
    const p = getProductById(id);
    return p?.motorisable;
  });

  // Skip if no motorisable products
  if (!hasMotorProducts) {
    // Auto-advance
    if (state.motorisationPreference === '') {
      updateState({ motorisationPreference: 'manual' });
    }
    onNext();
    return null;
  }

  const handleSelect = (value: 'manual' | 'motorised' | 'smart') => {
    updateState({
      motorisationPreference: value,
      lineItems: state.lineItems.map((item) => {
        const product = getProductById(item.productType);
        return {
          ...item,
          motorised: product?.motorisable ? value !== 'manual' : false,
        };
      }),
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
        Would You Like Motorised Operation?
      </h2>
      <p className="text-muted-foreground mb-8">
        Upgrade your window furnishings with effortless motorised control.
      </p>

      {/* Benefits */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {benefits.map(({ icon: Icon, label, desc }) => (
          <div key={label} className="p-3 rounded-lg bg-card border border-border text-center">
            <Icon className="w-5 h-5 text-accent mx-auto mb-2" />
            <p className="text-xs font-semibold text-foreground">{label}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{desc}</p>
          </div>
        ))}
      </div>

      {/* Options */}
      <div className="space-y-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleSelect(opt.value)}
            className={cn(
              'w-full p-5 rounded-xl border text-left transition-all duration-200',
              state.motorisationPreference === opt.value
                ? 'border-primary bg-primary/5 shadow-md'
                : 'border-border bg-card hover:border-accent hover:shadow-xs'
            )}
          >
            <p className="font-medium text-foreground">{opt.label}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{opt.desc}</p>
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-10">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 w-4 h-4" /> Back
        </Button>
        <Button onClick={onNext} disabled={!state.motorisationPreference}>
          Continue <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default MotorisationStep;
