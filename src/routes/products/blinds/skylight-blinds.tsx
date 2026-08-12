import { createFileRoute } from "@tanstack/react-router";
import SkylightBlindsPage from "@/pages/SkylightBlindsPage";
import { productJsonLd } from "@/lib/productSchema";

const TITLE = "Skylight Blinds Melbourne | Motorised Skylight Blinds | Tip Top Blinds";
const DESCRIPTION =
  "Custom motorised skylight blinds for roof windows and skylights. Blockout & translucent fabrics, Somfy motors, installed across Melbourne. Free measure & quote.";

export const Route = createFileRoute("/products/blinds/skylight-blinds")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: productJsonLd({
          name: "Motorised Skylight Blinds",
          description: DESCRIPTION,
          path: "/products/blinds/skylight-blinds",
        }),
      },
    ],
  }),
  component: SkylightBlindsPage,
});
