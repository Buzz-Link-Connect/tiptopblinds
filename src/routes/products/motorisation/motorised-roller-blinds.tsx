import { createFileRoute } from "@tanstack/react-router";
import MotorisedRollerBlindsPage from "@/pages/MotorisedRollerBlindsPage";

export const Route = createFileRoute("/products/motorisation/motorised-roller-blinds")({
  component: MotorisedRollerBlindsPage,
});
