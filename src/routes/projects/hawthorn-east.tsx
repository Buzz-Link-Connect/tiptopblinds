import { createFileRoute } from "@tanstack/react-router";
import HawthornEastProjectPage from "@/pages/projects/HawthornEastProjectPage";

export const Route = createFileRoute("/projects/hawthorn-east")({
  component: HawthornEastProjectPage,
});
