import { createFileRoute } from "@tanstack/react-router";
import MotorisedCurtainsPage from "@/pages/MotorisedCurtainsPage";

export const Route = createFileRoute("/products/motorisation/motorised-curtains")({
  component: MotorisedCurtainsPage,
});
