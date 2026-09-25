import { createFileRoute } from "@tanstack/react-router";
import CategoryHubPage from "@/pages/CategoryHubPage";
import { HUBS, hubHead } from "@/data/categoryHubs";

export const Route = createFileRoute("/products/indoor")({
  head: () => hubHead("indoor"),
  component: () => <CategoryHubPage content={HUBS.indoor.content} />,
});
