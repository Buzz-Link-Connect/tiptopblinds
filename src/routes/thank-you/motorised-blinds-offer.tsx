import { createFileRoute } from "@tanstack/react-router";
import MotorisedBlindsThankYouPage from "@/pages/MotorisedBlindsThankYouPage";

export const Route = createFileRoute("/thank-you/motorised-blinds-offer")({
  component: MotorisedBlindsThankYouPage,
});
