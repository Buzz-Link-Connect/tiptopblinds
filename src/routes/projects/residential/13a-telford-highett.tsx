import { createFileRoute } from "@tanstack/react-router";
import TelfordHighettPage from "@/pages/projects/TelfordHighettPage";

const TITLE = "13a Telford Highett Townhouse Project | Sheer Curtains Highett | Tiptop Blinds";
const DESCRIPTION =
  "Explore 13a Telford Highett — a boutique two-townhouse project in Highett, Melbourne, featuring S-fold sheer curtains, double curtain systems and tailored blockout solutions by Tiptop Blinds.";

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
