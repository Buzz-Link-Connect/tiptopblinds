import { createFileRoute } from "@tanstack/react-router";
import MotorisedCurtainsPage from "@/pages/MotorisedCurtainsPage";

export const Route = createFileRoute("/products/motorisation/motorised-curtains")({
  head: () => ({
    meta: [
      { title: "Motorised Curtains Melbourne | Electric Curtain Tracks | Tip Top Blinds" },
      { name: "description", content: "Smart motorised curtain tracks with home automation integration. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Motorised Curtains Melbourne | Electric Curtain Tracks | Tip Top Blinds" },
      { property: "og:description", content: "Smart motorised curtain tracks with home automation integration. Custom made and installed across Melbourne." },
    ],
  }),
  component: MotorisedCurtainsPage,
});
