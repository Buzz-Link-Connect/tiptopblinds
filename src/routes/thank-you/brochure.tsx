import { createFileRoute } from "@tanstack/react-router";
import BrochureThankYouPage from "@/pages/BrochureThankYouPage";

export const Route = createFileRoute("/thank-you/brochure")({
  head: () => ({
    meta: [
      { title: "Thank You — Your Brochure Is On Its Way | Tip Top Blinds" },
      { property: "og:title", content: "Thank You — Your Brochure Is On Its Way | Tip Top Blinds" },
    ],
  }),
  component: BrochureThankYouPage,
});
