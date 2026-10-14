import { createFileRoute } from "@tanstack/react-router";
import CategoryHubPage from "@/pages/CategoryHubPage";
import { HUBS, hubHead } from "@/data/categoryHubs";

export const Route = createFileRoute("/products/outdoor/")({
  head: () => hubHead("outdoor"),
  component: () => <CategoryHubPage content={HUBS.outdoor.content} />,
});
