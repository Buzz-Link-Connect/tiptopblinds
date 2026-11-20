import { createFileRoute } from "@tanstack/react-router";
import VenetianBlindsMelbourneGuidePage from "@/pages/VenetianBlindsMelbourneGuidePage";
import hero from "@/assets/venetian-blinds/venetian-blinds-quality-blinds.jpg?responsive";

export const Route = createFileRoute("/products/blinds/venetian-blinds-melbourne-guide")({
  head: () => ({
    meta: [
      { title: "Venetian Blinds Melbourne | Custom Made | Tiptop Blinds" },
      { name: "description", content: "A side-by-side comparison of timber, aluminium and PVC venetian blinds for the Melbourne climate — durability, cost and which suits each room." },
      { property: "og:title", content: "Venetian Blinds Melbourne | Custom Made | Tiptop Blinds" },
      { property: "og:description", content: "A side-by-side comparison of timber, aluminium and PVC venetian blinds for the Melbourne climate — durability, cost and which suits each room." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", imageSrcSet: hero.sources.webp, imageSizes: "100vw", fetchPriority: "high" }],
  }),
  component: VenetianBlindsMelbourneGuidePage,
});
