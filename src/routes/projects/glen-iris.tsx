import { createFileRoute } from "@tanstack/react-router";
import GlenIrisProjectPage from "@/pages/projects/GlenIrisProjectPage";

export const Route = createFileRoute("/projects/glen-iris")({
  component: GlenIrisProjectPage,
});
