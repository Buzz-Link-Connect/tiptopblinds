import { createFileRoute } from "@tanstack/react-router";
import MotorisedOutdoorBlindsPage from "@/pages/MotorisedOutdoorBlindsPage";

export const Route = createFileRoute("/products/motorisation/motorised-outdoor-blinds")({
  head: () => ({
    meta: [
      { title: "Motorised Outdoor Blinds Melbourne | Electric Patio Blinds | Tip Top Blinds" },
      { name: "description", content: "Motorised outdoor blinds with weather sensors and smart home integration. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Motorised Outdoor Blinds Melbourne | Electric Patio Blinds | Tip Top Blinds" },
      { property: "og:description", content: "Motorised outdoor blinds with weather sensors and smart home integration. Custom made and installed across Melbourne." },
    ],
  }),
  component: MotorisedOutdoorBlindsPage,
});
