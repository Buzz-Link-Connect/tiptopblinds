import { createFileRoute } from "@tanstack/react-router";
import ExternalVenetiansPage from "@/pages/ExternalVenetiansPage";

export const Route = createFileRoute("/products/outdoor/external-venetians")({
  head: () => ({
    meta: [
      { title: "External Venetian Blinds Melbourne | Outdoor Venetians | Tip Top Blinds" },
      { name: "description", content: "External venetian blinds for superior sun control and energy efficiency. Custom made and installed across Melbourne." },
      { property: "og:title", content: "External Venetian Blinds Melbourne | Outdoor Venetians | Tip Top Blinds" },
      { property: "og:description", content: "External venetian blinds for superior sun control and energy efficiency. Custom made and installed across Melbourne." },
    ],
  }),
  component: ExternalVenetiansPage,
});
