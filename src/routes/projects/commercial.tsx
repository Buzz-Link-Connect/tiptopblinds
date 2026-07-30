import { createFileRoute } from "@tanstack/react-router";
import CommercialProjectsPage from "@/pages/CommercialProjectsPage";

export const Route = createFileRoute("/projects/commercial")({
  component: CommercialProjectsPage,
});
