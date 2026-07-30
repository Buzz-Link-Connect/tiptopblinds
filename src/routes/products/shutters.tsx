import { createFileRoute } from "@tanstack/react-router";
import ShuttersPage from "@/pages/ShuttersPage";

export const Route = createFileRoute("/products/shutters")({
  component: ShuttersPage,
});
