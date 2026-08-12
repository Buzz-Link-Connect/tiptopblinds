import { createFileRoute } from "@tanstack/react-router";
import SheerCurtainsPage from "@/pages/SheerCurtainsPage";
import { productJsonLd } from "@/lib/productSchema";

const TITLE = "Sheer Curtains Melbourne | S-Fold & Pencil Pleat | Tip Top Blinds";
const DESCRIPTION =
  "Luxury sheer curtains in S-Fold and pencil pleat styles. Premium linen and voile fabrics, custom made and professionally installed across Melbourne.";

export const Route = createFileRoute("/products/curtains/sheer-curtains")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: productJsonLd({
          name: "Custom Sheer Curtains",
          description: DESCRIPTION,
          path: "/products/curtains/sheer-curtains",
        }),
      },
    ],
  }),
  component: SheerCurtainsPage,
});
