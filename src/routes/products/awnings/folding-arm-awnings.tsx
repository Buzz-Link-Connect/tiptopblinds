import { createFileRoute } from "@tanstack/react-router";
import FoldingArmAwningsPage from "@/pages/FoldingArmAwningsPage";
import { productJsonLd } from "@/lib/productSchema";

const TITLE = "Folding Arm Awnings Melbourne | Motorised Retractable | Tip Top Blinds";
const DESCRIPTION =
  "Premium folding arm awnings — retractable, motorised options with wind & rain sensors. Custom made in Clayton and installed across Melbourne. Cassette and open-arm models from Italian designer Mario Mazzer.";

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
