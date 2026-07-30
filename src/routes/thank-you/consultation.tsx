import { createFileRoute } from "@tanstack/react-router";
import ConsultationThankYouPage from "@/pages/ConsultationThankYouPage";

export const Route = createFileRoute("/thank-you/consultation")({
  component: ConsultationThankYouPage,
});
