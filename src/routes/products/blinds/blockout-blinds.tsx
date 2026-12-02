import { createFileRoute } from "@tanstack/react-router";
import BlockoutBlindsPage from "@/pages/BlockoutBlindsPage";

export const Route = createFileRoute("/products/blinds/blockout-blinds")({
  head: () => ({
    meta: [
      { title: "Blockout Roller Blinds Melbourne | Tiptop Blinds" },
      { name: "description", content: "Premium blockout roller blinds for complete light control and privacy. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Blockout Roller Blinds Melbourne | Tiptop Blinds" },
      { property: "og:description", content: "Premium blockout roller blinds for complete light control and privacy. Custom made and installed across Melbourne." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlockoutBlindsPage,
});
