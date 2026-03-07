import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Check, Sparkles, ListChecks } from 'lucide-react';
import {
  getEnabledProducts,
  PRIORITIES,
  ROOM_PRODUCT_RECOMMENDATIONS,
  PRIORITY_PRODUCT_MAP,
} from '@/data/estimatorConfig';
import type { EstimatorState } from '@/hooks/useEstimatorState';
import { cn } from '@/lib/utils';
import { useMemo } from 'react';

interface ProductSelectionStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const ProductSelectionStep = ({ state, updateState, onNext, onBack }: ProductSelectionStepProps) => {
  const enabledProducts = getEnabledProducts();

  // Build recommendations from rooms + priorities
  const recommendations = useMemo(() => {
    const scores: Record<string, number> = {};

    state.rooms.forEach((room) => {
      const recs = ROOM_PRODUCT_RECOMMENDATIONS[room] || [];
      recs.forEach((pid, i) => {
        scores[pid] = (scores[pid] || 0) + (recs.length - i);
      });
    });

    state.priorities.forEach((priority) => {
      const recs = PRIORITY_PRODUCT_MAP[priority] || [];
      recs.forEach((pid, i) => {
        scores[pid] = (scores[pid] || 0) + (recs.length - i) * 2;
      });
    });

    return Object.entries(scores)
      .filter(([id]) => enabledProducts.some((p) => p.id === id))
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([id]) => id);
  }, [state.rooms, state.priorities, enabledProducts]);

  const toggleProduct = (id: string) => {
    const products = state.selectedProducts.includes(id)
      ? state.selectedProducts.filter((p) => p !== id)
      : [...state.selectedProducts, id];
    updateState({ selectedProducts: products });
  };

  const togglePriority = (p: string) => {
    const priorities = state.priorities.includes(p)
      ? state.priorities.filter((x) => x !== p)
      : [...state.priorities, p];
    updateState({ priorities });
  };

  const acceptRecommendations = () => {
    updateState({
      selectedProducts: recommendations,
      recommendedProducts: recommendations,
    });
  };

  // Step 1: Choose mode
  if (!state.selectionMode) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        className="max-w-lg mx-auto text-center"
      >
        <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
          What Are You Most Interested In?
        </h2>
        <p className="text-muted-foreground mb-10">
          We can recommend the best products for your needs, or you can choose directly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => updateState({ selectionMode: 'know' })}
            className="p-6 rounded-xl border border-border bg-card hover:border-accent hover:shadow-md transition-all text-left"
          >
            <ListChecks className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-medium text-foreground mb-1">I Know What I Want</h3>
            <p className="text-sm text-muted-foreground">Browse and select your preferred products directly.</p>
          </button>

          <button
            onClick={() => updateState({ selectionMode: 'recommend' })}
            className="p-6 rounded-xl border border-border bg-card hover:border-accent hover:shadow-md transition-all text-left"
          >
            <Sparkles className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-medium text-foreground mb-1">Recommend the Best Option</h3>
            <p className="text-sm text-muted-foreground">Tell us what matters most and we'll suggest the ideal products.</p>
          </button>
        </div>

        <div className="flex justify-start mt-10">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2 w-4 h-4" /> Back
          </Button>
        </div>
      </motion.div>
    );
  }

  // Step 2a: Recommend → priorities
  if (state.selectionMode === 'recommend' && state.selectedProducts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
          What Matters Most to You?
        </h2>
        <p className="text-muted-foreground mb-8">Select your top priorities to help us recommend the perfect products.</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {PRIORITIES.map((p) => {
            const selected = state.priorities.includes(p);
            return (
              <button
                key={p}
                onClick={() => togglePriority(p)}
                className={cn(
                  'px-3 py-3 rounded-lg border text-sm font-medium transition-all duration-200',
                  selected
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:border-accent'
                )}
              >
                {p}
              </button>
            );
          })}
        </div>

        {state.priorities.length > 0 && recommendations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-xl bg-card border border-border"
          >
            <h3 className="font-cormorant text-xl font-medium text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              Our Recommendations
            </h3>
            <div className="space-y-2 mb-4">
              {recommendations.map((id) => {
                const product = enabledProducts.find((p) => p.id === id);
                return product ? (
                  <div key={id} className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{product.label}</span>
                  </div>
                ) : null;
              })}
            </div>
            <Button onClick={acceptRecommendations} className="w-full">
              Use These Recommendations
            </Button>
          </motion.div>
        )}

        <div className="flex justify-between mt-10">
          <Button variant="outline" onClick={() => updateState({ selectionMode: '', priorities: [] })}>
            <ArrowLeft className="mr-2 w-4 h-4" /> Back
          </Button>
        </div>
      </motion.div>
    );
  }

  // Step 2b: Direct selection OR after recommendation
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
        Select Your Products
      </h2>
      <p className="text-muted-foreground mb-8">Choose the products you'd like to include in your estimate.</p>

      <div className="mb-6">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">Internal</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {enabledProducts.filter((p) => p.category === 'internal').map((product) => {
            const selected = state.selectedProducts.includes(product.id);
            return (
              <button
                key={product.id}
                onClick={() => toggleProduct(product.id)}
                className={cn(
                  'relative px-4 py-4 rounded-lg border text-left transition-all duration-200',
                  selected
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'border-border bg-card hover:border-accent hover:shadow-sm'
                )}
              >
                {selected && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <span className="text-sm font-medium text-foreground">{product.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">External</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {enabledProducts.filter((p) => p.category === 'external').map((product) => {
            const selected = state.selectedProducts.includes(product.id);
            return (
              <button
                key={product.id}
                onClick={() => toggleProduct(product.id)}
                className={cn(
                  'relative px-4 py-4 rounded-lg border text-left transition-all duration-200',
                  selected
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'border-border bg-card hover:border-accent hover:shadow-sm'
                )}
              >
                {selected && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <span className="text-sm font-medium text-foreground">{product.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between mt-10">
        <Button
          variant="outline"
          onClick={() => {
            if (state.selectionMode === 'know') {
              updateState({ selectionMode: '', selectedProducts: [] });
            } else {
              updateState({ selectedProducts: [], recommendedProducts: [] });
            }
          }}
        >
          <ArrowLeft className="mr-2 w-4 h-4" /> Back
        </Button>
        <Button onClick={onNext} disabled={state.selectedProducts.length === 0}>
          Continue <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductSelectionStep;
