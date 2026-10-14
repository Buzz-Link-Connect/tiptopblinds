import { createFileRoute } from "@tanstack/react-router";
import PrivacyPolicy from "@/pages/PrivacyPolicy";

const TITLE = "Privacy Policy | Tip Top Blinds";
const DESCRIPTION =
  "Read the Tip Top Blinds privacy policy to learn how we collect, use and protect your personal information when you browse, enquire or book.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "robots", content: "noindex, follow" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: PrivacyPolicy,
});
