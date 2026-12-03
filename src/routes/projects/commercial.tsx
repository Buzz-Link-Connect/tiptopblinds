import { createFileRoute } from "@tanstack/react-router";
import CommercialProjectsPage from "@/pages/CommercialProjectsPage";

export const Route = createFileRoute("/projects/commercial")({
  head: () => ({
    meta: [
      { title: "Commercial Projects Melbourne | Tiptop Blinds" },
      { name: "description", content: "The modern Australian café featured natural light throughout the breakfast and lunch venue, and flexible window covering options were required to manage the flow of sunlight throughout different times of day." },
      { property: "og:title", content: "Commercial Projects Melbourne | Tiptop Blinds" },
      { property: "og:description", content: "The modern Australian café featured natural light throughout the breakfast and lunch venue, and flexible window covering options were required to manage the flow of sunlight throughout different times of day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://tiptopblinds.com.au/projects/commercial" },
    ],
    links: [{ rel: "canonical", href: "https://tiptopblinds.com.au/projects/commercial" }],
  }),
  component: CommercialProjectsPage,
});
