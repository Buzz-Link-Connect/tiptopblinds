import { createFileRoute } from "@tanstack/react-router";
import RollerBlindsPage from "@/pages/RollerBlindsPage";
import { productJsonLd } from "@/lib/productSchema";
import heroDesktop from "@/assets/roller-blinds/hero-banner-new.jpg?responsive";
import heroMobile from "@/assets/roller-blinds/hero-mobile.jpg?responsive";

const TITLE = "Roller Blinds Melbourne | Blockout & Sunscreen | Tiptop Blinds";
const DESCRIPTION =
  "Premium custom-made roller blinds in Melbourne. Blockout, sunscreen, light-filtering and motorised options. Manufactured in our Clayton factory and professionally installed across metropolitan Melbourne.";

export const Route = createFileRoute("/products/blinds/roller-blinds")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", imageSrcSet: heroMobile.sources.webp, imageSizes: "100vw", media: "(max-width: 767px)", fetchPriority: "high" },
      { rel: "preload", as: "image", imageSrcSet: heroDesktop.sources.webp, imageSizes: "100vw", media: "(min-width: 768px)", fetchPriority: "high" },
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
