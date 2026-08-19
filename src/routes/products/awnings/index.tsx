import { createFileRoute } from "@tanstack/react-router";
import AwningsPage from "@/pages/AwningsPage";

export const Route = createFileRoute("/products/awnings/")({
  head: () => ({
    meta: [
      { title: "Folding Arm & Outdoor Awnings Melbourne | Tip Top Blinds" },
      { name: "description", content: "Custom folding arm, straight drop and outdoor awnings in Melbourne. Australian-made, professionally measured and installed. Free measure and quote." },
      { property: "og:title", content: "Folding Arm & Outdoor Awnings Melbourne | Tip Top Blinds" },
      { property: "og:description", content: "Custom folding arm, straight drop and outdoor awnings in Melbourne. Australian-made, professionally measured and installed. Free measure and quote." },
    ],
  }),
  component: AwningsPage,
});
