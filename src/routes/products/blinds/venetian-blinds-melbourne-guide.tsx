import { createFileRoute } from "@tanstack/react-router";
import VenetianBlindsMelbourneGuidePage from "@/pages/VenetianBlindsMelbourneGuidePage";

export const Route = createFileRoute("/products/blinds/venetian-blinds-melbourne-guide")({
  head: () => ({
    meta: [
      { title: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { name: "description", content: "A side-by-side comparison of timber, aluminium and PVC venetian blinds for the Melbourne climate — durability, cost and which suits each room." },
      { property: "og:title", content: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { property: "og:description", content: "A side-by-side comparison of timber, aluminium and PVC venetian blinds for the Melbourne climate — durability, cost and which suits each room." },
    ],
  }),
  component: VenetianBlindsMelbourneGuidePage,
});
