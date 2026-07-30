import { createFileRoute } from "@tanstack/react-router";
import BlockoutBlindsPage from "@/pages/BlockoutBlindsPage";

export const Route = createFileRoute("/products/blinds/blockout-blinds")({
  component: BlockoutBlindsPage,
});
