import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Tiptop Blinds | Melbourne Window Furnishing Experts" },
      { name: "description", content: "Learn about Tiptop Blinds - Melbourne's trusted window furnishing specialists. Family business with showroom in Clayton. Quality guaranteed." },
      { property: "og:title", content: "About Tiptop Blinds | Melbourne Window Furnishing Experts" },
      { property: "og:description", content: "Learn about Tiptop Blinds - Melbourne's trusted window furnishing specialists. Family business with showroom in Clayton. Quality guaranteed." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://tiptopblinds.com.au/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});
