import { createFileRoute } from "@tanstack/react-router";
import HighettProjectPage from "@/pages/projects/HighettProjectPage";

export const Route = createFileRoute("/projects/highett")({
  head: () => ({
    meta: [
      { title: "Highett Townhouse Project | Tip Top Blinds" },
      { name: "description", content: "A boutique two-townhouse development in Highett VIC 3190 featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout." },
      { property: "og:title", content: "Highett Townhouse Project | Tip Top Blinds" },
      { property: "og:description", content: "A boutique two-townhouse development in Highett VIC 3190 featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout." },
    ],
  }),
  component: HighettProjectPage,
});
