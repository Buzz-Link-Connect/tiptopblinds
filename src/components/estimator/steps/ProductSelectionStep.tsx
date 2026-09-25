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

// Product images mapping
import rollerBlindsImg from '@/assets/products/roller-blinds.jpg';
import romanBlindsImg from '@/assets/products/roman-blinds.jpg';
import venetianBlindsImg from '@/assets/products/venetian-blinds.jpg';
import plantationShuttersImg from '@/assets/products/plantation-shutters.jpg';
import sheerCurtainsImg from '@/assets/products/sheer-curtains.jpg';
import foldingArmAwningImg from '@/assets/products/folding-arm-awning.jpg';
import roofSystemsImg from '@/assets/products/roof-systems.jpg';
import doubleRollerImg from '@/assets/roller-blinds/double-roller-blinds.jpg';
import doubleCurtainsImg from '@/assets/double-curtains/hero-banner.jpg';
import awningsImg from '@/assets/awnings/hero-awnings.jpg';
import alfrescoImg from '@/assets/alfresco-zip-screens/ziptrak-blinds.jpg';
import externalVenetiansImg from '@/assets/external-venetians/hero-external-venetians.jpg';
import skylightImg from '@/assets/skylight-blinds/sun-control.webp';

const PRODUCT_IMAGES: Record<string, string> = {
  'roller-blinds': rollerBlindsImg,
  'double-roller-blinds': doubleRollerImg,
  'roman-blinds': romanBlindsImg,
  'venetian-blinds': venetianBlindsImg,
  'plantation-shutters': plantationShuttersImg,
  'sheer-curtains': sheerCurtainsImg,
  'double-curtains': doubleCurtainsImg,
  'awnings': awningsImg,
  'alfresco-zip-screens': alfrescoImg,
  'external-venetians': externalVenetiansImg,
  'skylight-blinds': skylightImg,
  'folding-arm-awnings': foldingArmAwningImg,
  'external-roof-systems': roofSystemsImg,
};

interface ProductSelectionStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const ProductSelectionStep = ({ state, updateState, onNext, onBack }: ProductSelectionStepProps) => {
  const enabledProducts = getEnabledProducts();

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
            <div className="space-y-3 mb-5">
              {recommendations.map((id) => {
                const product = enabledProducts.find((p) => p.id === id);
                const img = PRODUCT_IMAGES[id];
                return product ? (
                  <div key={id} className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                    {img && (
                      <img loading="lazy" decoding="async"
                        src={img}
                        alt={product.label}
                        className="w-14 h-14 rounded-md object-cover flex-shrink-0"
                      />
                    )}
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm font-medium">{product.label}</span>
                    </div>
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
  const ProductCard = ({ product }: { product: typeof enabledProducts[0] }) => {
    const selected = state.selectedProducts.includes(product.id);
    const img = PRODUCT_IMAGES[product.id];

    return (
      <motion.button
        key={product.id}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => toggleProduct(product.id)}
        className={cn(
          'relative rounded-xl border overflow-hidden text-left transition-all duration-300 group',
          selected
            ? 'border-primary shadow-lg ring-1 ring-primary/20'
            : 'border-border bg-card hover:border-accent hover:shadow-md'
        )}
      >
        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          {img ? (
            <img loading="lazy" decoding="async"
              src={img}
              alt={product.label}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-3xl text-muted-foreground/40">🪟</span>
            </div>
          )}
          {/* Selection overlay */}
          {selected && (
            <div className="absolute inset-0 bg-primary/10" />
          )}
        </div>

        {/* Label */}
        <div className="p-3">
          <span className="text-sm font-medium text-foreground">{product.label}</span>
        </div>

        {/* Checkmark */}
        {selected && (
          <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-md">
            <Check className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
        )}
      </motion.button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
        Select Your Products
      </h2>
      <p className="text-muted-foreground mb-8">Choose the products you'd like to include in your estimate.</p>

      <div className="mb-8">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Indoor</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {enabledProducts.filter((p) => p.category === 'internal').map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Outdoor</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {enabledProducts.filter((p) => p.category === 'external').map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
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
