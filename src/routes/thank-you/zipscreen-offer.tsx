import { createFileRoute } from "@tanstack/react-router";
import ZipscreenThankYouPage from "@/pages/ZipscreenThankYouPage";

const TITLE = "Thank You — $1,000 Off Zipscreen Blinds Claim Received | Tip Top Blinds";

export const Route = createFileRoute("/thank-you/zipscreen-offer")({
  head: () => ({
    meta: [
      { title: TITLE },
      { property: "og:title", content: TITLE },
    ],
  }),
  component: ZipscreenThankYouPage,
});
