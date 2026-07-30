import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Lightbulb } from 'lucide-react';
import { getEstimatorTips } from '@/lib/estimator-tips.functions';

interface Tip {
  title: string;
  tip: string;
}

interface AiTipsProps {
  products: string[];
  rooms: string[];
  propertyType: string;
  motorisation: string;
  priorities: string[];
  totalLow: number;
  totalHigh: number;
}

const AiTips = ({ products, rooms, propertyType, motorisation, priorities, totalLow, totalHigh }: AiTipsProps) => {
  const [tips, setTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTips = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('estimator-tips', {
          body: { products, rooms, propertyType, motorisation, priorities, totalLow, totalHigh },
        });

        if (!error && data?.tips?.length) {
          setTips(data.tips);
        }
      } catch (e) {
        console.warn('AI tips unavailable:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchTips();
  }, []);

  if (!loading && tips.length === 0) return null;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.6 }}
      className="rounded-xl border border-border bg-card p-6 mb-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-accent" />
        <h3 className="font-cormorant text-xl font-medium text-foreground">Personalised Tips For You</h3>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-muted shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-1/3" />
                <div className="h-3 bg-muted rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {tips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
            >
              <Lightbulb className="w-4 h-4 text-accent mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">{tip.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{tip.tip}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default AiTips;
