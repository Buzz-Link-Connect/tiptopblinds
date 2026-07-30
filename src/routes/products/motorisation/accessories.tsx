import { createFileRoute } from "@tanstack/react-router";
import MotorisedAccessoriesPage from "@/pages/MotorisedAccessoriesPage";

export const Route = createFileRoute("/products/motorisation/accessories")({
  component: MotorisedAccessoriesPage,
});
