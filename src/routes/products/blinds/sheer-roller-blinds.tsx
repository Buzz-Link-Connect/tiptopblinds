import { createFileRoute } from "@tanstack/react-router";
import SheerRollerBlindsPage from "@/pages/SheerRollerBlindsPage";

export const Route = createFileRoute("/products/blinds/sheer-roller-blinds")({
  head: () => ({
    meta: [
      { title: "Sheer Roller Blinds Melbourne | Sunscreen Blinds | Tip Top Blinds" },
      { name: "description", content: "Light filtering sheer roller blinds for soft diffused light. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Sheer Roller Blinds Melbourne | Sunscreen Blinds | Tip Top Blinds" },
      { property: "og:description", content: "Light filtering sheer roller blinds for soft diffused light. Custom made and installed across Melbourne." },
    ],
  }),
  component: SheerRollerBlindsPage,
});
