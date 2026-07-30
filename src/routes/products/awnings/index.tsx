import { createFileRoute } from "@tanstack/react-router";
import AwningsPage from "@/pages/AwningsPage";

export const Route = createFileRoute("/products/awnings/")({
  head: () => ({
    meta: [
      { title: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { name: "description", content: "Premium folding arm awnings, window awnings and outdoor blinds. UV protection and weather resistance, custom made and professionally installed across Melbourne." },
      { property: "og:title", content: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { property: "og:description", content: "Premium folding arm awnings, window awnings and outdoor blinds. UV protection and weather resistance, custom made and professionally installed across Melbourne." },
    ],
  }),
  component: AwningsPage,
});
