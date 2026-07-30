import { createFileRoute } from "@tanstack/react-router";
import RomanBlindsPage from "@/pages/RomanBlindsPage";

export const Route = createFileRoute("/products/curtains/roman-blinds")({
  head: () => ({
    meta: [
      { title: "Roman Blinds Melbourne | Custom Fabric Blinds | Tip Top Blinds" },
      { name: "description", content: "Elegant Roman blinds in premium fabrics. Soft fold and flat fold styles, custom made and installed across Melbourne." },
      { property: "og:title", content: "Roman Blinds Melbourne | Custom Fabric Blinds | Tip Top Blinds" },
      { property: "og:description", content: "Elegant Roman blinds in premium fabrics. Soft fold and flat fold styles, custom made and installed across Melbourne." },
    ],
  }),
  component: RomanBlindsPage,
});
