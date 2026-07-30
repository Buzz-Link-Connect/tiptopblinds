import { createFileRoute } from "@tanstack/react-router";
import Products from "@/pages/Products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Window Furnishings | Blinds, Curtains, Shutters & Awnings | Tip Top Blinds" },
      { name: "description", content: "Browse our complete range of blinds, curtains, shutters and awnings. Custom made in Melbourne." },
      { property: "og:title", content: "Window Furnishings | Blinds, Curtains, Shutters & Awnings | Tip Top Blinds" },
      { property: "og:description", content: "Browse our complete range of blinds, curtains, shutters and awnings. Custom made in Melbourne." },
    ],
  }),
  component: Products,
});
