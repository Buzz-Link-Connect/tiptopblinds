import { createFileRoute } from "@tanstack/react-router";
import GlenWaverleyProjectPage from "@/pages/projects/GlenWaverleyProjectPage";

export const Route = createFileRoute("/projects/glen-waverley")({
  component: GlenWaverleyProjectPage,
});
