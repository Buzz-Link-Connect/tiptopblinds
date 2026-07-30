import { createFileRoute } from "@tanstack/react-router";
import Testimonials from "@/pages/Testimonials";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Customer Reviews | 5-Star Rated | Tip Top Blinds Melbourne" },
      { name: "description", content: "Read verified customer reviews. 5-star rated on Google." },
      { property: "og:title", content: "Customer Reviews | 5-Star Rated | Tip Top Blinds Melbourne" },
      { property: "og:description", content: "Read verified customer reviews. 5-star rated on Google." },
    ],
  }),
  component: Testimonials,
});
