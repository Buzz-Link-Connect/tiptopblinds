import { createFileRoute } from "@tanstack/react-router";
import TermsOfService from "@/pages/TermsOfService";

const TITLE = "Terms of Service | Tip Top Blinds";
const DESCRIPTION =
  "Read the Tip Top Blinds terms of service for using our website, including intellectual property, external links and liability.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "robots", content: "noindex, follow" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: TermsOfService,
});
