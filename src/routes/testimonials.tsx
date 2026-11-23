import { createFileRoute } from "@tanstack/react-router";
import Testimonials from "@/pages/Testimonials";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Customer Reviews | 4.3★ on Google | Tiptop Blinds" },
      { name: "description", content: "Read verified customer reviews. Rated 4.3★ from 262 Google reviews." },
      { property: "og:title", content: "Customer Reviews | 4.3★ on Google | Tiptop Blinds" },
      { property: "og:description", content: "Read verified customer reviews. Rated 4.3★ from 262 Google reviews." },
    ],
  }),
  component: Testimonials,
});
