import { createFileRoute } from "@tanstack/react-router";
import RollerBlindsPage from "@/pages/RollerBlindsPage";

export const Route = createFileRoute("/products/blinds/roller-blinds")({
  component: RollerBlindsPage,
});
