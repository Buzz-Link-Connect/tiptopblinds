import { createFileRoute } from "@tanstack/react-router";
import KewProjectPage from "@/pages/projects/KewProjectPage";

export const Route = createFileRoute("/projects/kew")({
  component: KewProjectPage,
});
