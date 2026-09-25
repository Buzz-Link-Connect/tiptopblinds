import { createFileRoute } from "@tanstack/react-router";
import CategoryHubPage from "@/pages/CategoryHubPage";
import { HUBS, hubHead } from "@/data/categoryHubs";

export const Route = createFileRoute("/products/custom-solutions")({
  head: () => hubHead("custom-solutions"),
  component: () => <CategoryHubPage content={HUBS["custom-solutions"].content} />,
});
