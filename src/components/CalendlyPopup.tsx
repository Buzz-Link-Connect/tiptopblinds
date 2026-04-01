import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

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
        <iframe
          src={CALENDLY_URL}
          title="Book a Showroom Visit"
          className="w-full h-full border-0"
          loading="lazy"
        />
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
