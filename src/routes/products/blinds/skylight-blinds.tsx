import { createFileRoute } from "@tanstack/react-router";
import SkylightBlindsPage from "@/pages/SkylightBlindsPage";
import { productJsonLd } from "@/lib/productSchema";
import { SKYLIGHT_TITLE as TITLE, SKYLIGHT_DESCRIPTION as DESCRIPTION } from "@/lib/skylightSeo";

export const Route = createFileRoute("/products/blinds/skylight-blinds")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "product" },
      { property: "og:url", content: "https://tiptopblinds.com.au/products/blinds/skylight-blinds" },
      { name: "twitter:card", content: "summary_large_image" },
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
