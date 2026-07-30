import { createFileRoute } from "@tanstack/react-router";
import SheerRollerBlindsPage from "@/pages/SheerRollerBlindsPage";

export const Route = createFileRoute("/products/blinds/sheer-roller-blinds")({
  component: SheerRollerBlindsPage,
});
