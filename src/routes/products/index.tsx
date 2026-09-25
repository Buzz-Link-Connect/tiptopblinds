import { createFileRoute } from "@tanstack/react-router";
import Products from "@/pages/Products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Window Furnishings Melbourne | Blinds & Shutters | Tip Top" },
      { name: "description", content: "Browse our complete range of blinds, curtains, shutters and awnings. Custom made in Melbourne." },
      { property: "og:title", content: "Window Furnishings Melbourne | Blinds & Shutters | Tip Top" },
      { property: "og:description", content: "Browse our complete range of blinds, curtains, shutters and awnings. Custom made in Melbourne." },
    ],
  }),
  component: Products,
});
