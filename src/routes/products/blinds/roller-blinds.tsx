import { createFileRoute } from "@tanstack/react-router";
import RollerBlindsPage from "@/pages/RollerBlindsPage";

export const Route = createFileRoute("/products/blinds/roller-blinds")({
  head: () => ({
    meta: [
      { title: "Roller Blinds Melbourne | Custom Blockout & Sunscreen ★4.9 | Tip Top Blinds" },
      { name: "description", content: "Premium custom-made roller blinds in Melbourne. Blockout, sunscreen, light-filtering and motorised options. Manufactured in our Clayton factory and professionally installed across metropolitan Melbourne." },
      { property: "og:title", content: "Roller Blinds Melbourne | Custom Blockout & Sunscreen ★4.9 | Tip Top Blinds" },
      { property: "og:description", content: "Premium custom-made roller blinds in Melbourne. Blockout, sunscreen, light-filtering and motorised options. Manufactured in our Clayton factory and professionally installed across metropolitan Melbourne." },
    ],
  }),
  component: RollerBlindsPage,
});
