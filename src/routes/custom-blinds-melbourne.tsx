import { createFileRoute } from "@tanstack/react-router";
import CustomBlindsMelbournePage from "@/pages/CustomBlindsMelbournePage";

export const Route = createFileRoute("/custom-blinds-melbourne")({
  head: () => ({
    meta: [
      { title: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { name: "description", content: "Custom-made blinds in Melbourne — roller, blockout, sheer, roman, venetian and shutters. Measured, manufactured in our Clayton factory and professionally installed across metropolitan Melbourne at factory-direct prices." },
      { property: "og:title", content: "Tip Top Blinds | Premium Window Furnishings Melbourne" },
      { property: "og:description", content: "Custom-made blinds in Melbourne — roller, blockout, sheer, roman, venetian and shutters. Measured, manufactured in our Clayton factory and professionally installed across metropolitan Melbourne at factory-direct prices." },
    ],
  }),
  component: CustomBlindsMelbournePage,
});
