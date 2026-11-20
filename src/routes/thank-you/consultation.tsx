import { createFileRoute } from "@tanstack/react-router";
import ConsultationThankYouPage from "@/pages/ConsultationThankYouPage";

export const Route = createFileRoute("/thank-you/consultation")({
  head: () => ({
    meta: [
      { title: "Thank You — Consultation Request Received | Tiptop Blinds" },
      { property: "og:title", content: "Thank You — Consultation Request Received | Tiptop Blinds" },
    ],
  }),
  component: ConsultationThankYouPage,
});
