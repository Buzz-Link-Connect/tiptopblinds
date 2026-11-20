import { lazy, Suspense, useState } from "react";

const SubmitPlansModal = lazy(() => import("@/components/SubmitPlansModal"));

export function useSubmitPlans() {
  const [plansOpen, setPlansOpen] = useState(false);
  const openPlans = () => setPlansOpen(true);
  const SubmitPlansDialog = () => plansOpen ? (
    <Suspense fallback={null}>
      <SubmitPlansModal open={plansOpen} onOpenChange={setPlansOpen} />
    </Suspense>
  ) : null;
  return { plansOpen, openPlans, SubmitPlansDialog };
}