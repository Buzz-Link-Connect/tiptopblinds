import { createFileRoute } from "@tanstack/react-router";
import TelfordHighettPage from "@/pages/projects/TelfordHighettPage";

const TITLE = "Highett Townhouses Sheer Curtains | Tiptop Blinds";
const DESCRIPTION =
  "Explore Highett Townhouses — a boutique two-townhouse project in Highett, Melbourne, featuring S-fold sheer curtains, double curtain systems and tailored blockout solutions by Tiptop Blinds.";

export const Route = createFileRoute("/projects/residential/13a-telford-highett")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: TelfordHighettPage,
});
