import { createFileRoute } from "@tanstack/react-router";
import CaulfieldNorthProjectPage from "@/pages/projects/CaulfieldNorthProjectPage";

export const Route = createFileRoute("/projects/caulfield-north")({
  component: CaulfieldNorthProjectPage,
});
