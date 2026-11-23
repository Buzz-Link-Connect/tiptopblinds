import { createFileRoute } from "@tanstack/react-router";
import SkylightBlindsPage from "@/pages/SkylightBlindsPage";
import { productJsonLd } from "@/lib/productSchema";

const TITLE = "Skylight Blinds Melbourne | Stop Heat & Glare | Tiptop Blinds";
const DESCRIPTION =
  "Too hot or bright under your skylight? Motorised skylight blinds in blockout or light-filtering fabric with Somfy motors. Free measure & quote across Melbourne.";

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
