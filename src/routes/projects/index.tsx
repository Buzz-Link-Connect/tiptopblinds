import { createFileRoute } from "@tanstack/react-router";
import ProjectsPage, { PROJECTS_DESC } from "@/pages/ProjectsPage";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Window Furnishing Projects Melbourne | Tiptop Blinds" },
      { name: "description", content: PROJECTS_DESC },
      { property: "og:title", content: "Window Furnishing Projects Melbourne | Tiptop Blinds" },
      { property: "og:description", content: PROJECTS_DESC },
      { property: "og:url", content: "https://tiptopblinds.com.au/projects" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ProjectsPage,
});
