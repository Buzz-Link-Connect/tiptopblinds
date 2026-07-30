import { createFileRoute } from "@tanstack/react-router";
import SheerCurtainsPage from "@/pages/SheerCurtainsPage";

export const Route = createFileRoute("/products/curtains/sheer-curtains")({
  head: () => ({
    meta: [
      { title: "Sheer Curtains Melbourne | S-Fold & Pencil Pleat | Tip Top Blinds" },
      { name: "description", content: "Luxury sheer curtains in S-Fold and pencil pleat styles. Premium linen and voile fabrics, custom made and professionally installed across Melbourne." },
      { property: "og:title", content: "Sheer Curtains Melbourne | S-Fold & Pencil Pleat | Tip Top Blinds" },
      { property: "og:description", content: "Luxury sheer curtains in S-Fold and pencil pleat styles. Premium linen and voile fabrics, custom made and professionally installed across Melbourne." },
    ],
  }),
  component: SheerCurtainsPage,
});
