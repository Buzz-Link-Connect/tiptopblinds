import { createFileRoute } from "@tanstack/react-router";
import FoldingArmAwningsPage from "@/pages/FoldingArmAwningsPage";
import { productJsonLd } from "@/lib/productSchema";

const TITLE = "Folding Arm Awnings Melbourne | Free Quote | Tiptop Blinds";
const DESCRIPTION =
  "Shade your deck in seconds. Retractable folding arm awnings with motor and wind sensor options, custom made in our Clayton factory. Book a free measure & quote.";

export const Route = createFileRoute("/products/awnings/folding-arm-awnings")({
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
          name: "Folding Arm Awnings",
          description: DESCRIPTION,
          path: "/products/awnings/folding-arm-awnings",
        }),
      },
    ],
  }),
  component: FoldingArmAwningsPage,
});
