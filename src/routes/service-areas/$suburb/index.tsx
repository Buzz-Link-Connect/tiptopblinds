import { createFileRoute } from "@tanstack/react-router";
import SuburbPage from "@/pages/SuburbPage";

export const Route = createFileRoute("/service-areas/$suburb/")({
  component: SuburbPage,
});
