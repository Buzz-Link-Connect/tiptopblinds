import { createFileRoute } from "@tanstack/react-router";
import ShuttersPage from "@/pages/ShuttersPage";
import { productJsonLd } from "@/lib/productSchema";

const TITLE = "Plantation Shutters Melbourne | Custom Shutters | Tip Top Blinds";
const DESCRIPTION =
  "Premium PVC and basswood plantation shutters. Waterproof options for bathrooms, custom made and professionally installed across Melbourne";

export const Route = createFileRoute("/products/shutters")({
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
          name: "Custom Plantation Shutters",
          description: DESCRIPTION,
          path: "/products/shutters",
        }),
      },
    ],
  }),
  component: ShuttersPage,
});
