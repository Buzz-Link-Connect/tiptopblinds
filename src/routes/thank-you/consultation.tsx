import { createFileRoute } from "@tanstack/react-router";
import ConsultationThankYouPage from "@/pages/ConsultationThankYouPage";

export const Route = createFileRoute("/thank-you/consultation")({
  head: () => ({
    meta: [
      { title: "Thank You — Consultation Request Received | Tip Top Blinds" },
      { property: "og:title", content: "Thank You — Consultation Request Received | Tip Top Blinds" },
    ],
  }),
  component: ConsultationThankYouPage,
});
