import { createFileRoute } from "@tanstack/react-router";
import EstimatorPage from "@/pages/EstimatorPage";

export const Route = createFileRoute("/estimate")({
  component: EstimatorPage,
});
