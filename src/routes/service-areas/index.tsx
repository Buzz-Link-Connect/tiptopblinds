import { createFileRoute } from "@tanstack/react-router";
import ServiceAreas from "@/pages/ServiceAreas";

export const Route = createFileRoute("/service-areas/")({
  component: ServiceAreas,
});
