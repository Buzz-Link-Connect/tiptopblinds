import { createFileRoute } from "@tanstack/react-router";
import ServiceAreas from "@/pages/ServiceAreas";

export const Route = createFileRoute("/service-areas/")({
  head: () => ({
    meta: [
      { title: "Service Areas Melbourne | Window Furnishing Installation | Tip Top Blinds" },
      { name: "description", content: "Tip Top Blinds serves all Melbourne suburbs with free measure and quote." },
      { property: "og:title", content: "Service Areas Melbourne | Window Furnishing Installation | Tip Top Blinds" },
      { property: "og:description", content: "Tip Top Blinds serves all Melbourne suburbs with free measure and quote." },
    ],
  }),
  component: ServiceAreas,
});
