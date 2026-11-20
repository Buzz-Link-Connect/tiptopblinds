import { lazy, Suspense, type ComponentProps } from "react";

// Popups are split into their own files so their code (and the database
// client they use) isn't part of the first download. They still mount right
// after the page loads, so their timers and behaviour are unchanged.
const AwningsOfferPopupImpl = lazy(() => import("@/components/AwningsOfferPopup"));
const MotorisedBlindsOfferPopupImpl = lazy(() => import("@/components/MotorisedBlindsOfferPopup"));
const ExitIntentPopupImpl = lazy(() => import("@/components/ExitIntentPopup"));

export const AwningsOfferPopup = (props: ComponentProps<typeof AwningsOfferPopupImpl>) =>
  props.showOnLoad === false && !props.externalOpen ? null : (
    <Suspense fallback={null}><AwningsOfferPopupImpl {...props} /></Suspense>
  );
export const MotorisedBlindsOfferPopup = (props: ComponentProps<typeof MotorisedBlindsOfferPopupImpl>) =>
  props.showOnLoad === false && !props.externalOpen ? null : (
    <Suspense fallback={null}><MotorisedBlindsOfferPopupImpl {...props} /></Suspense>
  );
export const ExitIntentPopup = () => (
  <Suspense fallback={null}><ExitIntentPopupImpl /></Suspense>
);
