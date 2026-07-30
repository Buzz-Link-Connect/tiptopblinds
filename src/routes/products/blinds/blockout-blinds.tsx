import { createFileRoute } from "@tanstack/react-router";
import BlockoutBlindsPage from "@/pages/BlockoutBlindsPage";

export const Route = createFileRoute("/products/blinds/blockout-blinds")({
  head: () => ({
    meta: [
      { title: "Blockout Blinds Melbourne | Complete Light Control | Tip Top Blinds" },
      { name: "description", content: "Premium blockout roller blinds for complete light control and privacy. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Blockout Blinds Melbourne | Complete Light Control | Tip Top Blinds" },
      { property: "og:description", content: "Premium blockout roller blinds for complete light control and privacy. Custom made and installed across Melbourne." },
    ],
  }),
  component: BlockoutBlindsPage,
});
