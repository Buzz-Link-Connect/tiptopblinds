import { createFileRoute } from "@tanstack/react-router";
import DoubleRollerBlindsPage from "@/pages/DoubleRollerBlindsPage";

export const Route = createFileRoute("/products/blinds/double-roller-blinds")({
  component: DoubleRollerBlindsPage,
});
