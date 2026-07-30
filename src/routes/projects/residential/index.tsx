import { createFileRoute } from "@tanstack/react-router";
import ResidentialProjectsPage from "@/pages/ResidentialProjectsPage";

export const Route = createFileRoute("/projects/residential/")({
  component: ResidentialProjectsPage,
});
