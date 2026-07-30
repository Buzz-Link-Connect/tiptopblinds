import { createFileRoute } from "@tanstack/react-router";
import MalvernProjectPage from "@/pages/projects/MalvernProjectPage";

export const Route = createFileRoute("/projects/malvern")({
  component: MalvernProjectPage,
});
