import { createFileRoute } from "@tanstack/react-router";
import ZipScreensPage from "@/pages/ZipScreensPage";
import { productJsonLd } from "@/lib/productSchema";

const TITLE = "Zipscreen Blinds Melbourne | Outdoor Blinds Installed | Tip Top Blinds";
const DESCRIPTION =
  "Premium Zipscreen outdoor blinds with wind-rated channel-guided zip track system. UV protection, motorisation options, custom made and installed across Melbourne — Hawthorn, Kew, Brighton, Glen Waverley, Toorak, Caulfield, Mt Eliza and surrounding suburbs.";

export const Route = createFileRoute("/products/outdoor/zipscreens")({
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
          name: "Zipscreen Outdoor Blinds",
          description: DESCRIPTION,
          path: "/products/outdoor/zipscreens",
        }),
      },
    ],
  }),
  component: ZipScreensPage,
});
