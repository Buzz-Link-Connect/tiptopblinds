import { createFileRoute } from "@tanstack/react-router";
import ExternalRoofSystemsPage from "@/pages/ExternalRoofSystemsPage";

export const Route = createFileRoute("/products/outdoor/external-roof-systems")({
  head: () => ({
    meta: [
      { title: "External Roof Systems Melbourne | Pergola Blinds | Tip Top Blinds" },
      { name: "description", content: "Retractable roof systems and pergola covers for outdoor living. Custom made and installed across Melbourne." },
      { property: "og:title", content: "External Roof Systems Melbourne | Pergola Blinds | Tip Top Blinds" },
      { property: "og:description", content: "Retractable roof systems and pergola covers for outdoor living. Custom made and installed across Melbourne." },
    ],
  }),
  component: ExternalRoofSystemsPage,
});
