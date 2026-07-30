import { createFileRoute } from "@tanstack/react-router";
import HighettProjectPage from "@/pages/projects/HighettProjectPage";

export const Route = createFileRoute("/projects/highett")({
  head: () => ({
    meta: [
      { title: "Highett Project VIC 3190 | Boutique Townhouse Development | Tiptop Blinds" },
      { name: "description", content: "A boutique two-townhouse development in Highett VIC 3190 featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout." },
      { property: "og:title", content: "Highett Project VIC 3190 | Boutique Townhouse Development | Tiptop Blinds" },
      { property: "og:description", content: "A boutique two-townhouse development in Highett VIC 3190 featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout." },
    ],
  }),
  component: HighettProjectPage,
});
