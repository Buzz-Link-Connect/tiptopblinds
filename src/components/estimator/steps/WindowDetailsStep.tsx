import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, Plus, Trash2, Info } from 'lucide-react';
import { MOUNT_TYPES, ACCESS_LEVELS, WINDOW_SHAPES, getEnabledProducts } from '@/data/estimatorConfig';
import type { EstimatorState } from '@/hooks/useEstimatorState';
import type { LineItem } from '@/utils/estimatorPricing';
import { cn } from '@/lib/utils';
import { v4 as uuidv4 } from 'crypto';

interface WindowDetailsStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

function createLineItem(productType: string): LineItem {
  return {
    id: crypto.randomUUID(),
    areaName: '',
    productType,
    widthMm: 0,
    heightMm: 0,
    mountType: 'Not sure',
    accessDifficulty: 'Ground floor easy',
    windowShape: 'Standard window',
    quantity: 1,
    materialType: '',
    fabricTier: 'Standard',
    motorised: false,
  };
}

const SelectionRow = ({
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
  <div>
    <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
    <div className="flex flex-wrap gap-1.5 mt-1">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={cn(
            'px-2.5 py-1 rounded text-xs font-medium transition-all',
            value === opt
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-foreground hover:bg-accent/20'
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

const WindowDetailsStep = ({ state, updateState, onNext, onBack }: WindowDetailsStepProps) => {
  const enabledProducts = getEnabledProducts();

  // Auto-create line items from selected products if empty
  if (state.lineItems.length === 0 && state.selectedProducts.length > 0) {
    const items = state.selectedProducts.map((pid) => createLineItem(pid));
    updateState({ lineItems: items });
  }

  const updateLineItem = (index: number, partial: Partial<LineItem>) => {
    const items = [...state.lineItems];
    items[index] = { ...items[index], ...partial };
    updateState({ lineItems: items });
  };

  const addLineItem = () => {
    const defaultProduct = state.selectedProducts[0] || '';
    updateState({ lineItems: [...state.lineItems, createLineItem(defaultProduct)] });
  };

  const removeLineItem = (index: number) => {
    if (state.lineItems.length <= 1) return;
    updateState({ lineItems: state.lineItems.filter((_, i) => i !== index) });
  };

  const canProceed = state.lineItems.length > 0 && state.lineItems.every(
    (item) => item.widthMm > 0 && item.heightMm > 0 && item.productType
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
        Window &amp; Opening Details
      </h2>
      <p className="text-muted-foreground mb-2">
        Add details for each window or opening you'd like covered.
      </p>
      <div className="flex items-start gap-2 p-3 rounded-lg bg-muted mb-8">
        <Info className="w-4 h-4 text-accent mt-0.5 shrink-0" />
        <p className="text-xs text-muted-foreground">
          Don't worry if measurements aren't exact. Our team will confirm everything during the free measure.
        </p>
      </div>

      <div className="space-y-6">
        {state.lineItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-xl border border-border bg-card"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground">Opening {index + 1}</h3>
              {state.lineItems.length > 1 && (
                <button onClick={() => removeLineItem(index)} className="text-muted-foreground hover:text-destructive transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Area Name</Label>
                <Input
                  placeholder="e.g. Master Bedroom"
                  value={item.areaName}
                  onChange={(e) => updateLineItem(index, { areaName: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Product</Label>
                <select
                  value={item.productType}
                  onChange={(e) => updateLineItem(index, { productType: e.target.value })}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">Select product</option>
                  {enabledProducts
                    .filter((p) => state.selectedProducts.includes(p.id))
                    .map((p) => (
                      <option key={p.id} value={p.id}>{p.label}</option>
                    ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Width (mm)</Label>
                <Input
                  type="number"
                  placeholder="1500"
                  value={item.widthMm || ''}
                  onChange={(e) => updateLineItem(index, { widthMm: parseInt(e.target.value) || 0 })}
                  className="mt-1"
                  inputMode="numeric"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Height (mm)</Label>
                <Input
                  type="number"
                  placeholder="2100"
                  value={item.heightMm || ''}
                  onChange={(e) => updateLineItem(index, { heightMm: parseInt(e.target.value) || 0 })}
                  className="mt-1"
                  inputMode="numeric"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Quantity</Label>
                <Input
                  type="number"
                  min={1}
                  max={20}
                  value={item.quantity}
                  onChange={(e) => updateLineItem(index, { quantity: Math.max(1, parseInt(e.target.value) || 1) })}
                  className="mt-1"
                  inputMode="numeric"
                />
              </div>
            </div>

            <div className="space-y-3">
              <SelectionRow label="Mount Type" options={MOUNT_TYPES} value={item.mountType} onChange={(v) => updateLineItem(index, { mountType: v })} />
              <SelectionRow label="Access" options={ACCESS_LEVELS} value={item.accessDifficulty} onChange={(v) => updateLineItem(index, { accessDifficulty: v })} />
              <SelectionRow label="Shape" options={WINDOW_SHAPES} value={item.windowShape} onChange={(v) => updateLineItem(index, { windowShape: v })} />
            </div>
          </motion.div>
        ))}
      </div>

      <Button variant="outline" onClick={addLineItem} className="mt-4 w-full border-dashed">
        <Plus className="mr-2 w-4 h-4" /> Add Another Opening
      </Button>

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

export default WindowDetailsStep;
