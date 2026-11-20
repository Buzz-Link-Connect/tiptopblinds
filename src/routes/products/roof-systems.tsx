import { createFileRoute, redirect } from "@tanstack/react-router";
import CategoryHubPage from "@/pages/CategoryHubPage";
import { HUBS, hubHead } from "@/data/categoryHubs";

export const Route = createFileRoute("/products/roof-systems")({
  beforeLoad: () => { throw redirect({ href: "/products/outdoor/external-roof-systems", statusCode: 301 }); },
  head: () => hubHead("roof-systems"),
  component: () => <CategoryHubPage content={HUBS["roof-systems"].content} />,
});
