import { createFileRoute } from "@tanstack/react-router";
import SkylightBlindsPage from "@/pages/SkylightBlindsPage";

export const Route = createFileRoute("/products/blinds/skylight-blinds")({
  component: SkylightBlindsPage,
});
