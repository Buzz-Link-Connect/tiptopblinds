import { createFileRoute } from "@tanstack/react-router";
import MotorisedAccessoriesPage from "@/pages/MotorisedAccessoriesPage";

export const Route = createFileRoute("/products/motorisation/accessories")({
  head: () => ({
    meta: [
      { title: "Motorisation Accessories Melbourne | Smart Home Controls | Tip Top Blinds" },
      { name: "description", content: "Smart home motorisation accessories for blinds & curtains. Remotes, hubs, sensors & voice control. Expert setup in Melbourne." },
      { property: "og:title", content: "Motorisation Accessories Melbourne | Smart Home Controls | Tip Top Blinds" },
      { property: "og:description", content: "Smart home motorisation accessories for blinds & curtains. Remotes, hubs, sensors & voice control. Expert setup in Melbourne." },
    ],
  }),
  component: MotorisedAccessoriesPage,
});
