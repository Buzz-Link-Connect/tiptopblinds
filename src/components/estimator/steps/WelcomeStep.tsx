import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calculator, Clock, Shield, Star } from 'lucide-react';

interface WelcomeStepProps {
  onNext: () => void;
}

const WelcomeStep = ({ onNext }: WelcomeStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="text-center max-w-2xl mx-auto"
    >
      {/* Icon */}
      <div className="w-16 h-16 mx-auto mb-8 rounded-full bg-secondary flex items-center justify-center">
        <Calculator className="w-8 h-8 text-primary" />
      </div>

      {/* Headline */}
      <h1 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6 leading-tight">
        Get Your Instant Window <br className="hidden md:block" />Furnishing Estimate
      </h1>

      {/* Subheadline */}
      <p className="text-lg text-muted-foreground mb-10 max-w-lg mx-auto leading-relaxed">
        Answer a few quick questions to receive an indicative price range and product recommendations for your space.
      </p>

      {/* Trust badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { icon: Clock, label: 'Takes 2 minutes' },
          { icon: Shield, label: 'No obligation' },
          { icon: Star, label: '70+ years experience' },
          { icon: Calculator, label: 'Instant results' },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-2 p-3 rounded-lg bg-card">
            <Icon className="w-5 h-5 text-accent" />
            <span className="text-xs font-medium text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <Button
        onClick={onNext}
        size="lg"
        className="px-10 py-6 text-base font-medium tracking-wide"
      >
        Start My Estimate
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>

      {/* Disclaimer */}
      <p className="mt-8 text-xs text-muted-foreground max-w-md mx-auto">
        This tool provides indicative estimates only. Final pricing is confirmed after a free professional measure and consultation.
      </p>
    </motion.div>
  );
};

export default WelcomeStep;
