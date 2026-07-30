import { createFileRoute } from "@tanstack/react-router";
import SkylightBlindsPage from "@/pages/SkylightBlindsPage";

export const Route = createFileRoute("/products/blinds/skylight-blinds")({
  head: () => ({
    meta: [
      { title: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { name: "description", content: "Custom motorised skylight blinds for roof windows and skylights. Blockout & translucent fabrics, Somfy motors, installed across Melbourne. Free measure & quote." },
      { property: "og:title", content: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { property: "og:description", content: "Custom motorised skylight blinds for roof windows and skylights. Blockout & translucent fabrics, Somfy motors, installed across Melbourne. Free measure & quote." },
    ],
  }),
  component: SkylightBlindsPage,
});
