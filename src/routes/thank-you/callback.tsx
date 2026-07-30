import { createFileRoute } from "@tanstack/react-router";
import CallbackThankYouPage from "@/pages/CallbackThankYouPage";

export const Route = createFileRoute("/thank-you/callback")({
  component: CallbackThankYouPage,
});
