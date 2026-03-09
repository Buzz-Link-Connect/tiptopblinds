import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Calendar, Phone, Info, Shield } from 'lucide-react';
import type { LineItemEstimate } from '@/utils/estimatorPricing';
import { getProductById } from '@/data/estimatorConfig';
import AiTips from '../AiTips';

interface ResultsStepProps {
  firstName: string;
  totalLow: number;
  totalHigh: number;
  lineItems: LineItemEstimate[];
  discountPercent: number;
  totalWindows: number;
  motorisationInterest: boolean;
  products: string[];
  rooms: string[];
  propertyType: string;
  motorisation: string;
  priorities: string[];
  onReset: () => void;
}

const GHL_CALLBACK_URL = 'https://api.leadconnectorhq.com/widget/booking/zF5IaKNlNFHav5acLsWw';

const formatCurrency = (n: number) =>
  new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(n);

const ResultsStep = ({
  firstName,
  totalLow,
  totalHigh,
  lineItems,
  discountPercent,
  totalWindows,
  motorisationInterest,
  products,
  rooms,
  propertyType,
  motorisation,
  priorities,
  onReset,
}: ResultsStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      {/* Success header */}
      <div className="text-center mb-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-16 h-16 mx-auto mb-6 rounded-full bg-emerald-100 flex items-center justify-center"
        >
          <CheckCircle2 className="w-8 h-8 text-emerald-600" />
        </motion.div>

        <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-3">
          {firstName ? `${firstName}, Your` : 'Your'} Instant Estimate Is Ready
        </h2>
        <p className="text-muted-foreground">
          Here's your personalised indicative price range based on the information provided.
        </p>
      </div>

      {/* Price card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-border bg-card p-8 mb-6 text-center"
      >
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
          Estimated Project Budget
        </p>
        <p className="font-cormorant text-5xl md:text-6xl font-light text-foreground">
          {formatCurrency(totalLow)} – {formatCurrency(totalHigh)}
        </p>

        {discountPercent > 0 && (
          <p className="mt-3 text-sm text-emerald-600 font-medium">
            Includes {Math.round(discountPercent * 100)}% multi-window discount ({totalWindows} windows)
          </p>
        )}

        {motorisationInterest && (
          <p className="mt-2 text-xs text-muted-foreground">Includes motorisation pricing</p>
        )}
      </motion.div>

      {/* Line item breakdown */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl border border-border bg-card p-6 mb-6"
      >
        <h3 className="font-cormorant text-xl font-medium text-foreground mb-4">Estimate Breakdown</h3>
        <div className="space-y-3">
          {lineItems.map((item, index) => {
            const product = getProductById(item.productType);
            return (
              <div key={item.id || index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.areaName || `Opening ${index + 1}`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {product?.label} · {item.widthMm}×{item.heightMm}mm
                    {item.quantity > 1 ? ` × ${item.quantity}` : ''}
                    {item.motorised ? ' · Motorised' : ''}
                    {item.fabricTier === 'Premium' ? ' · Premium' : ''}
                  </p>
                </div>
                <p className="text-sm font-medium text-foreground whitespace-nowrap">
                  {formatCurrency(item.totalLow)} – {formatCurrency(item.totalHigh)}
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* AI Tips */}
      <AiTips
        products={products}
        rooms={rooms}
        propertyType={propertyType}
        motorisation={motorisation}
        priorities={priorities}
        totalLow={totalLow}
        totalHigh={totalHigh}
      />

      {/* Disclaimer */}
      <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 mb-8">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div className="text-sm text-amber-800">
            <p className="font-medium mb-1">Indicative Estimate Only</p>
            <ul className="space-y-1 text-xs text-amber-700">
              <li>• Final pricing may vary after measure, access check, fabric/material selection, and installation requirements</li>
              <li>• A Tip Top Blinds consultant will confirm your exact quote during a free measure and consultation</li>
              <li>• This estimate is based on standard specifications and may change with custom requirements</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Next steps */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border border-border bg-card p-6 mb-8"
      >
        <h3 className="font-cormorant text-xl font-medium text-foreground mb-3">What Happens Next?</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Your instant estimate is ready. The next step is a free measure and expert consultation so we can confirm the perfect fit, finish and final quote.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <a
            href={GHL_CALLBACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <Calendar className="mr-2 w-4 h-4" />
            Book Consultation
          </a>
          <a
            href={GHL_CALLBACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-primary text-primary font-medium text-sm hover:bg-primary/5 transition-colors"
          >
            <Phone className="mr-2 w-4 h-4" />
            Request Callback
          </a>
        </div>
      </motion.div>

      {/* Trust indicators */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { icon: Shield, label: 'Quality Guaranteed' },
          { icon: Calendar, label: 'Free Measure & Quote' },
          { icon: CheckCircle2, label: '70+ Years Experience' },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-muted text-center">
            <Icon className="w-4 h-4 text-accent" />
            <span className="text-[10px] font-medium text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      {/* Start over */}
      <div className="text-center pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground mb-3">Need another estimate for a different project?</p>
        <Button variant="outline" onClick={onReset} className="px-8">
          Get Another Estimate
        </Button>
      </div>
    </motion.div>
  );
};

export default ResultsStep;
