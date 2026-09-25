import { createFileRoute } from "@tanstack/react-router";
import CustomBlindsMelbournePage from "@/pages/CustomBlindsMelbournePage";

export const Route = createFileRoute("/custom-blinds-melbourne")({
  head: () => ({
    meta: [
      { title: "Custom Blinds Melbourne | Made in Clayton | Tip Top Blinds" },
      { name: "description", content: "Custom blinds made in our Clayton factory — roller, roman, venetian and more. Factory-direct prices with a free measure & quote across Melbourne." },
      { property: "og:title", content: "Custom Blinds Melbourne | Made in Clayton | Tip Top Blinds" },
      { property: "og:description", content: "Custom blinds made in our Clayton factory — roller, roman, venetian and more. Factory-direct prices with a free measure & quote across Melbourne." },
    ],
  }),
  component: CustomBlindsMelbournePage,
});
