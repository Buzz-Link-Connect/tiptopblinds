import { createFileRoute } from "@tanstack/react-router";
import Gallery from "@/pages/Gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { name: "description", content: "Browse our gallery of premium blinds, curtains, shutters and awnings installations across Melbourne homes." },
      { property: "og:title", content: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { property: "og:description", content: "Browse our gallery of premium blinds, curtains, shutters and awnings installations across Melbourne homes." },
    ],
  }),
  component: Gallery,
});
