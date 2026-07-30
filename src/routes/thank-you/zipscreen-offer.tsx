import { createFileRoute } from "@tanstack/react-router";
import ZipscreenThankYouPage from "@/pages/ZipscreenThankYouPage";

export const Route = createFileRoute("/thank-you/zipscreen-offer")({
  component: ZipscreenThankYouPage,
});
