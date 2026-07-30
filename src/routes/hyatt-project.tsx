import { createFileRoute } from "@tanstack/react-router";
import HighettProjectPage from "@/pages/projects/HighettProjectPage";

export const Route = createFileRoute("/hyatt-project")({
  component: HighettProjectPage,
});
