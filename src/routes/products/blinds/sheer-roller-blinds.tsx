import { createFileRoute } from "@tanstack/react-router";
import SheerRollerBlindsPage from "@/pages/SheerRollerBlindsPage";

export const Route = createFileRoute("/products/blinds/sheer-roller-blinds")({
  head: () => ({
    meta: [
      { title: "Sheer Roller Blinds Melbourne | Sunscreen | Tiptop Blinds" },
      { name: "description", content: "Light filtering sheer roller blinds for soft diffused light. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Sheer Roller Blinds Melbourne | Sunscreen | Tiptop Blinds" },
      { property: "og:description", content: "Light filtering sheer roller blinds for soft diffused light. Custom made and installed across Melbourne." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SheerRollerBlindsPage,
});
