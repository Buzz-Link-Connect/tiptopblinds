import { createFileRoute } from "@tanstack/react-router";
import MotorisedBlindsThankYouPage from "@/pages/MotorisedBlindsThankYouPage";

export const Route = createFileRoute("/thank-you/motorised-blinds-offer")({
  head: () => ({
    meta: [
      { title: "Motorised Blinds Claim Received | Tiptop Blinds" },
      { property: "og:title", content: "Motorised Blinds Claim Received | Tiptop Blinds" },
    ],
  }),
  component: MotorisedBlindsThankYouPage,
});
