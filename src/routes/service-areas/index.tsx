import { createFileRoute } from "@tanstack/react-router";
import ServiceAreas from "@/pages/ServiceAreas";

export const Route = createFileRoute("/service-areas/")({
  head: () => ({
    meta: [
      { title: "Blinds & Curtains Across Melbourne | Tip Top Blinds" },
      { name: "description", content: "Tip Top Blinds serves all Melbourne suburbs with free measure and quote." },
      { property: "og:title", content: "Blinds & Curtains Across Melbourne | Tip Top Blinds" },
      { property: "og:description", content: "Tip Top Blinds serves all Melbourne suburbs with free measure and quote." },
    ],
  }),
  component: ServiceAreas,
});
