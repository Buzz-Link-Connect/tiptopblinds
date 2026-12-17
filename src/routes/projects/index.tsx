import { createFileRoute } from "@tanstack/react-router";
import ProjectsPage, { PROJECTS_DESC } from "@/pages/ProjectsPage";

export const Route = createFileRoute("/projects/")({
  // The canonical link comes from the root layout and never carries the ?product= filter, so filtered views are not duplicates.
  head: () => ({
    meta: [
      { title: "Window Furnishing Projects Melbourne | Tiptop Blinds" },
      { name: "description", content: PROJECTS_DESC },
      { property: "og:title", content: "Window Furnishing Projects Melbourne | Tiptop Blinds" },
      { property: "og:description", content: PROJECTS_DESC },
      { property: "og:url", content: "https://tiptopblinds.com.au/projects" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Window Furnishing Projects Melbourne | Tiptop Blinds" },
      { name: "twitter:description", content: PROJECTS_DESC },
    ],
  }),
  component: ProjectsPage,
});
