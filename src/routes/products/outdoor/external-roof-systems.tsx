import { createFileRoute } from "@tanstack/react-router";
import ExternalRoofSystemsPage from "@/pages/ExternalRoofSystemsPage";

export const Route = createFileRoute("/products/outdoor/external-roof-systems")({
  component: ExternalRoofSystemsPage,
});
