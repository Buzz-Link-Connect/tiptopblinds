import { createFileRoute } from "@tanstack/react-router";
import FoldingArmAwningsPage from "@/pages/FoldingArmAwningsPage";

export const Route = createFileRoute("/products/awnings/folding-arm-awnings")({
  head: () => ({
    meta: [
      { title: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { name: "description", content: "Premium folding arm awnings — retractable, motorised options with wind & rain sensors. Custom made in Clayton and installed across Melbourne. Cassette and open-arm models from Italian designer Mario Mazzer." },
      { property: "og:title", content: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { property: "og:description", content: "Premium folding arm awnings — retractable, motorised options with wind & rain sensors. Custom made in Clayton and installed across Melbourne. Cassette and open-arm models from Italian designer Mario Mazzer." },
    ],
  }),
  component: FoldingArmAwningsPage,
});
