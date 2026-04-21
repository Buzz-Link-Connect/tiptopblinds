import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import showroomPreview from "@/assets/showroom-calendly-preview.jpg";

const CALENDLY_URL = "https://calendly.com/tiptop-blinds/tiptop-blinds-showroom-visit?back=1&month=2026-04";

interface CalendlyPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CalendlyPopup = ({ open, onOpenChange }: CalendlyPopupProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl w-[95vw] h-[85vh] sm:h-[80vh] p-0 overflow-hidden rounded-lg [&>button]:top-2 [&>button]:right-2 [&>button]:z-10 [&>button]:bg-background/80 [&>button]:rounded-full [&>button]:p-1.5">
        <DialogTitle className="sr-only">Book a Showroom Visit</DialogTitle>
        <div className="flex flex-col h-full">
          <iframe
            src={CALENDLY_URL}
            title="Book a Showroom Visit"
            className="w-full flex-1 border-0"
            loading="lazy"
          />
          <div className="px-4 py-3 border-t border-border bg-secondary/30 text-center">
            <Link
              to="/showroom"
              onClick={() => onOpenChange(false)}
              className="text-sm tracking-wider uppercase text-foreground/70 hover:text-accent transition-colors duration-300"
            >
              Explore Our Showroom →
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CalendlyPopup;

/**
 * Hook to manage Calendly popup state.
 * Usage:
 *   const { calendlyOpen, openCalendly, CalendlyDialog } = useCalendly();
 *   <Button onClick={openCalendly}>Book</Button>
 *   <CalendlyDialog />
 */
export function useCalendly() {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const openCalendly = () => setCalendlyOpen(true);

  const CalendlyDialog = () => (
    <CalendlyPopup open={calendlyOpen} onOpenChange={setCalendlyOpen} />
  );

  return { calendlyOpen, openCalendly, CalendlyDialog };
}
