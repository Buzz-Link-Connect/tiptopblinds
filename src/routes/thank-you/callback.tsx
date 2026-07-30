import { createFileRoute } from "@tanstack/react-router";
import CallbackThankYouPage from "@/pages/CallbackThankYouPage";

export const Route = createFileRoute("/thank-you/callback")({
  head: () => ({
    meta: [
      { title: "Thank You — We'll Call You Shortly | Tip Top Blinds" },
      { property: "og:title", content: "Thank You — We'll Call You Shortly | Tip Top Blinds" },
    ],
  }),
  component: CallbackThankYouPage,
});
