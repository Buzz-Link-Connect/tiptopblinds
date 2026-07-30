import { createFileRoute } from "@tanstack/react-router";
import Blog from "@/pages/Blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog | Window Furnishing Tips & Guides | Tip Top Blinds" },
      { name: "description", content: "Blog | Window Furnishing Tips & Guides | Tip Top Blinds" },
      { property: "og:title", content: "Blog | Window Furnishing Tips & Guides | Tip Top Blinds" },
      { property: "og:description", content: "Blog | Window Furnishing Tips & Guides | Tip Top Blinds" },
    ],
  }),
  component: Blog,
});
