import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EstimatorProgressProps {
  currentStep: number;
  totalSteps: number;
}

const STEP_LABELS = [
  'Welcome',
  'Property',
  'Location',
  'Rooms',
  'Products',
  'Windows',
  'Materials',
  'Motorisation',
  'Photos',
  'Contact',
  'Estimate',
];

const EstimatorProgress = ({ currentStep, totalSteps }: EstimatorProgressProps) => {
  if (currentStep === 0) return null; // Hide on welcome

  const progress = (currentStep / (totalSteps - 1)) * 100;

  return (
    <div className="w-full mb-8">
      {/* Step indicator */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Step {currentStep} of {totalSteps - 1}
        </span>
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {STEP_LABELS[currentStep] || ''}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
};

export default EstimatorProgress;
