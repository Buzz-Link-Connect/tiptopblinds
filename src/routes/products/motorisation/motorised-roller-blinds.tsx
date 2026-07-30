import { createFileRoute } from "@tanstack/react-router";
import MotorisedRollerBlindsPage from "@/pages/MotorisedRollerBlindsPage";

export const Route = createFileRoute("/products/motorisation/motorised-roller-blinds")({
  head: () => ({
    meta: [
      { title: "Motorised Roller Blinds Melbourne | Smart Home Blinds | Tip Top Blinds" },
      { name: "description", content: "Smart motorised roller blinds with Somfy motors and home automation integration. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Motorised Roller Blinds Melbourne | Smart Home Blinds | Tip Top Blinds" },
      { property: "og:description", content: "Smart motorised roller blinds with Somfy motors and home automation integration. Custom made and installed across Melbourne." },
    ],
  }),
  component: MotorisedRollerBlindsPage,
});
