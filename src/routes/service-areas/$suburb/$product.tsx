import { createFileRoute } from "@tanstack/react-router";
import SuburbProductPage from "@/pages/SuburbProductPage";

export const Route = createFileRoute("/service-areas/$suburb/$product")({
  component: SuburbProductPage,
});
