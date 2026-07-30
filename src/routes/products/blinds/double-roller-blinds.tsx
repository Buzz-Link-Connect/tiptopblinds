import { createFileRoute } from "@tanstack/react-router";
import DoubleRollerBlindsPage from "@/pages/DoubleRollerBlindsPage";

export const Route = createFileRoute("/products/blinds/double-roller-blinds")({
  head: () => ({
    meta: [
      { title: "Double Roller Blinds Melbourne | Dual Day & Night | Tip Top Blinds" },
      { name: "description", content: "Premium double roller blinds combining blockout and sunscreen fabrics on one bracket. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Double Roller Blinds Melbourne | Dual Day & Night | Tip Top Blinds" },
      { property: "og:description", content: "Premium double roller blinds combining blockout and sunscreen fabrics on one bracket. Custom made and installed across Melbourne." },
    ],
  }),
  component: DoubleRollerBlindsPage,
});
