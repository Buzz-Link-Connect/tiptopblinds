import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { getProductById } from '@/data/estimatorConfig';
import type { EstimatorState } from '@/hooks/useEstimatorState';
import type { LineItem } from '@/utils/estimatorPricing';
import { cn } from '@/lib/utils';

interface MaterialStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const MaterialStep = ({ state, updateState, onNext, onBack }: MaterialStepProps) => {
  const updateLineItem = (index: number, partial: Partial<LineItem>) => {
    const items = [...state.lineItems];
    items[index] = { ...items[index], ...partial };
    updateState({ lineItems: items });
  };

  // Group line items by product type for cleaner UI
  const productGroups = state.lineItems.reduce((groups, item, index) => {
    const product = getProductById(item.productType);
    const key = item.productType;
    if (!groups[key]) groups[key] = { product, items: [] };
    groups[key].items.push({ item, index });
    return groups;
  }, {} as Record<string, { product: ReturnType<typeof getProductById>; items: { item: LineItem; index: number }[] }>);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
        Material &amp; Finish Options
      </h2>
      <p className="text-muted-foreground mb-8">
        Choose the material type and fabric tier for each product. These affect both appearance and pricing.
      </p>

      <div className="space-y-6">
        {Object.entries(productGroups).map(([productId, group]) => {
          const product = group.product;
          if (!product) return null;

          return (
            <div key={productId} className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-cormorant text-xl font-medium text-foreground mb-4">{product.label}</h3>

              {group.items.map(({ item, index }) => (
                <div key={item.id} className="mb-4 last:mb-0">
                  {group.items.length > 1 && (
                    <p className="text-xs text-muted-foreground mb-2">
                      {item.areaName || `Opening ${index + 1}`}
                    </p>
                  )}

                  {/* Material type */}
                  {product.materialOptions && product.materialOptions.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Material</p>
                      <div className="flex flex-wrap gap-2">
                        {product.materialOptions.map((mat) => (
                          <button
                            key={mat}
                            onClick={() => updateLineItem(index, { materialType: mat })}
                            className={cn(
                              'px-3 py-2 rounded-lg text-xs font-medium border transition-all',
                              item.materialType === mat
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border bg-background text-foreground hover:border-accent'
                            )}
                          >
                            {mat}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Fabric tier */}
                  {product.fabricTiers && product.fabricTiers.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Fabric Tier</p>
                      <div className="flex gap-2">
                        {product.fabricTiers.map((tier) => (
                          <button
                            key={tier}
                            onClick={() => updateLineItem(index, { fabricTier: tier })}
                            className={cn(
                              'px-4 py-2 rounded-lg text-xs font-medium border transition-all',
                              item.fabricTier === tier
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border bg-background text-foreground hover:border-accent'
                            )}
                          >
                            {tier}
                            {tier === 'Premium' && (
                              <span className="ml-1 text-[10px] opacity-70">+10–25%</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <div className="flex justify-between mt-10">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 w-4 h-4" /> Back
        </Button>
        <Button onClick={onNext}>
          Continue <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default MaterialStep;
