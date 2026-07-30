import { createFileRoute } from "@tanstack/react-router";
import BrochureThankYouPage from "@/pages/BrochureThankYouPage";

export const Route = createFileRoute("/thank-you/brochure")({
  component: BrochureThankYouPage,
});
