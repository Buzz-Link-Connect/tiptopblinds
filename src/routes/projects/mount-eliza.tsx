import { createFileRoute } from "@tanstack/react-router";
import MountElizaProjectPage from "@/pages/projects/MountElizaProjectPage";

export const Route = createFileRoute("/projects/mount-eliza")({
  component: MountElizaProjectPage,
});
