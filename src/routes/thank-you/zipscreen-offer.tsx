import { createFileRoute } from "@tanstack/react-router";
import ZipscreenThankYouPage from "@/pages/ZipscreenThankYouPage";

const TITLE = "Zipscreen Blinds Claim Received | Tiptop Blinds";

export const Route = createFileRoute("/thank-you/zipscreen-offer")({
  head: () => ({
    meta: [
      { title: TITLE },
      { property: "og:title", content: TITLE },
    ],
  }),
  component: ZipscreenThankYouPage,
});
