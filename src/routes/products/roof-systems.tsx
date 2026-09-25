import { createFileRoute } from "@tanstack/react-router";
import CategoryHubPage from "@/pages/CategoryHubPage";
import { HUBS, hubHead } from "@/data/categoryHubs";

export const Route = createFileRoute("/products/roof-systems")({
  head: () => hubHead("roof-systems"),
  component: () => <CategoryHubPage content={HUBS["roof-systems"].content} />,
});
