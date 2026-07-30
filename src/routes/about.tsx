import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Tip Top Blinds | Melbourne Window Furnishing Experts" },
      { name: "description", content: "We never compromise on materials or craftsmanship. Every product meets our exacting standards." },
      { property: "og:title", content: "About Tip Top Blinds | Melbourne Window Furnishing Experts" },
      { property: "og:description", content: "We never compromise on materials or craftsmanship. Every product meets our exacting standards." },
    ],
  }),
  component: About,
});
