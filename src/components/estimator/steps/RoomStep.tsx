import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ROOM_TYPES } from '@/data/estimatorConfig';
import type { EstimatorState } from '@/hooks/useEstimatorState';
import { cn } from '@/lib/utils';

interface RoomStepProps {
  state: EstimatorState;
  updateState: (partial: Partial<EstimatorState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const ROOM_ICONS: Record<string, string> = {
  'Living room': '🛋️',
  'Bedroom': '🛏️',
  'Kitchen': '🍳',
  'Bathroom': '🚿',
  'Dining': '🍽️',
  'Study': '📚',
  'Outdoor alfresco': '☀️',
  'Balcony': '🌿',
  'Patio': '🏡',
  'Shopfront / commercial frontage': '🏢',
  'Other': '✨',
};

const RoomStep = ({ state, updateState, onNext, onBack }: RoomStepProps) => {
  const toggleRoom = (room: string) => {
    const rooms = state.rooms.includes(room)
      ? state.rooms.filter((r) => r !== room)
      : [...state.rooms, room];
    updateState({ rooms });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="font-cormorant text-3xl md:text-4xl font-light text-foreground mb-2">
        Which Areas Need Window Coverings?
      </h2>
      <p className="text-muted-foreground mb-8">
        Select all rooms or spaces that need window furnishings. This helps us recommend the best products.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {ROOM_TYPES.map((room) => {
          const selected = state.rooms.includes(room);
          return (
            <button
              key={room}
              onClick={() => toggleRoom(room)}
              className={cn(
                'relative px-4 py-4 rounded-lg border text-left transition-all duration-200',
                selected
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-border bg-card hover:border-accent hover:shadow-xs'
              )}
            >
              {selected && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
              )}
              <span className="text-lg mb-1 block">{ROOM_ICONS[room] || '🪟'}</span>
              <span className="text-sm font-medium text-foreground">{room}</span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between mt-10">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 w-4 h-4" /> Back
        </Button>
        <Button onClick={onNext} disabled={state.rooms.length === 0}>
          Continue <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default RoomStep;
