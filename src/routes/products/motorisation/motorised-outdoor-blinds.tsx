import { createFileRoute } from "@tanstack/react-router";
import MotorisedOutdoorBlindsPage from "@/pages/MotorisedOutdoorBlindsPage";

export const Route = createFileRoute("/products/motorisation/motorised-outdoor-blinds")({
  component: MotorisedOutdoorBlindsPage,
});
