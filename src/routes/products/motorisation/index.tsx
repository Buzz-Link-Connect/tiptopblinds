import { createFileRoute } from "@tanstack/react-router";
import CategoryHubPage from "@/pages/CategoryHubPage";
import { HUBS, hubHead } from "@/data/categoryHubs";

export const Route = createFileRoute("/products/motorisation/")({
  head: () => hubHead("motorisation"),
  component: () => <CategoryHubPage content={HUBS.motorisation.content} showRecentProjects />,
});
