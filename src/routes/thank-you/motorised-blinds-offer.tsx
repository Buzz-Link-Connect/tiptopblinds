import { createFileRoute } from "@tanstack/react-router";
import MotorisedBlindsThankYouPage from "@/pages/MotorisedBlindsThankYouPage";

export const Route = createFileRoute("/thank-you/motorised-blinds-offer")({
  head: () => ({
    meta: [
      { title: "Thank You — 40% Off Motorised Blinds Claim Received | Tip Top Blinds" },
      { property: "og:title", content: "Thank You — 40% Off Motorised Blinds Claim Received | Tip Top Blinds" },
    ],
  }),
  component: MotorisedBlindsThankYouPage,
});
