import { createFileRoute } from "@tanstack/react-router";
import RollerBlindsPage from "@/pages/RollerBlindsPage";
import { productJsonLd } from "@/lib/productSchema";

const TITLE = "Roller Blinds Melbourne | Custom Blockout & Sunscreen ★4.9 | Tip Top Blinds";
const DESCRIPTION =
  "Premium custom-made roller blinds in Melbourne. Blockout, sunscreen, light-filtering and motorised options. Manufactured in our Clayton factory and professionally installed across metropolitan Melbourne.";

export const Route = createFileRoute("/products/blinds/roller-blinds")({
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
          name: "Custom Roller Blinds",
          description: DESCRIPTION,
          path: "/products/blinds/roller-blinds",
        }),
      },
    ],
  }),
  component: RollerBlindsPage,
});
