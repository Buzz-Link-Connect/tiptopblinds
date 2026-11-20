import { createFileRoute } from "@tanstack/react-router";
import Blog from "@/pages/Blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog | Window Furnishing Tips & Guides | Tiptop Blinds" },
      { name: "description", content: "Practical Melbourne guides on blinds, curtains, shutters, awnings, care and motorisation from Tip Top Blinds." },
      { property: "og:title", content: "Blog | Window Furnishing Tips & Guides | Tiptop Blinds" },
      { property: "og:description", content: "Practical Melbourne guides on blinds, curtains, shutters, awnings, care and motorisation from Tiptop Blinds." },
    ],
  }),
  component: Blog,
});
