import { createFileRoute } from "@tanstack/react-router";
import ExternalVenetiansPage from "@/pages/ExternalVenetiansPage";

export const Route = createFileRoute("/products/outdoor/external-venetians")({
  component: ExternalVenetiansPage,
});
