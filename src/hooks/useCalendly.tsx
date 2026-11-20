import { lazy, Suspense, useState } from "react";

const CalendlyPopup = lazy(() => import("@/components/CalendlyPopup"));

export function useCalendly() {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const openCalendly = () => setCalendlyOpen(true);
  const CalendlyDialog = () => calendlyOpen ? (
    <Suspense fallback={null}>
      <CalendlyPopup open={calendlyOpen} onOpenChange={setCalendlyOpen} />
    </Suspense>
  ) : null;
  return { calendlyOpen, openCalendly, CalendlyDialog };
}