import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import showroomPreview from "@/assets/showroom-calendly-preview.jpg";

const CALENDLY_URL = "https://calendly.com/tiptop-blinds/tiptop-blinds-showroom-visit?hide_event_type_details=1&hide_gdpr_banner=1";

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
          <Link
            to="/showroom"
            onClick={() => onOpenChange(false)}
            className="group relative block border-t border-border overflow-hidden bg-foreground"
          >
            <div className="flex items-stretch">
              {/* Image */}
              <div className="relative w-24 sm:w-36 flex-shrink-0 overflow-hidden">
                <img
                  src={showroomPreview}
                  alt="Tip Top Blinds designer showroom in Clayton"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-foreground/40" />
              </div>

              {/* Content */}
              <div className="flex-1 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4">
                <div className="text-left min-w-0">
                  <span className="block text-[10px] sm:text-xs tracking-[0.2em] uppercase text-background/60 mb-0.5 sm:mb-1">
                    Take a Peek Inside
                  </span>
                  <span className="block text-sm sm:text-base font-medium text-background truncate">
                    See What Our Showroom Looks Like
                  </span>
                </div>
                <span className="flex items-center gap-2 text-xs sm:text-sm tracking-wider uppercase text-background font-medium whitespace-nowrap">
                  <span className="hidden sm:inline">Tour Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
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
