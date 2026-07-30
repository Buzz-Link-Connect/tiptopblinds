import { createFileRoute } from "@tanstack/react-router";
import ProjectsPage from "@/pages/ProjectsPage";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Our Projects | Premium Window Furnishing Portfolio Melbourne | Tiptop Blinds" },
      { name: "description", content: "A boutique development of two high-end, contemporary townhouses in Highett VIC 3190 — featuring wall-to-wall S-fold sheers, double curtain master suites, and a cohesive design language throughout." },
      { property: "og:title", content: "Our Projects | Premium Window Furnishing Portfolio Melbourne | Tiptop Blinds" },
      { property: "og:description", content: "A boutique development of two high-end, contemporary townhouses in Highett VIC 3190 — featuring wall-to-wall S-fold sheers, double curtain master suites, and a cohesive design language throughout." },
    ],
  }),
  component: ProjectsPage,
});
