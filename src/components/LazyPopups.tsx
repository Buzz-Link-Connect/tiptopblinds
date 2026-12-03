import { lazy, Suspense, useEffect, useState, type ComponentProps } from "react";

// Popups are split into their own files so their code (and the database
// client they use) isn't part of the first download. They still mount right
// after the page loads, so their timers and behaviour are unchanged.
const AwningsOfferPopupImpl = lazy(() => import("@/components/AwningsOfferPopup"));
const MotorisedBlindsOfferPopupImpl = lazy(() => import("@/components/MotorisedBlindsOfferPopup"));
const ExitIntentPopupImpl = lazy(() => import("@/components/ExitIntentPopup"));

// Click-triggered popups load only once first opened, then stay mounted:
// the popup resets externalOpen to false right after opening, and unmounting
// then would discard its internal open state and close it instantly.
const useMountOnce = (props: { showOnLoad?: boolean; externalOpen?: boolean }) => {
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (props.externalOpen) setOpened(true);
  }, [props.externalOpen]);
  return props.showOnLoad !== false || props.externalOpen || opened;
};

export const AwningsOfferPopup = (props: ComponentProps<typeof AwningsOfferPopupImpl>) =>
  useMountOnce(props) ? (
    <Suspense fallback={null}><AwningsOfferPopupImpl {...props} /></Suspense>
  ) : null;
export const MotorisedBlindsOfferPopup = (props: ComponentProps<typeof MotorisedBlindsOfferPopupImpl>) =>
  useMountOnce(props) ? (
    <Suspense fallback={null}><MotorisedBlindsOfferPopupImpl {...props} /></Suspense>
  ) : null;
export const ExitIntentPopup = () => (
  <Suspense fallback={null}><ExitIntentPopupImpl /></Suspense>
);
