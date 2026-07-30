import { createFileRoute } from "@tanstack/react-router";
import ResidentialProjectsPage from "@/pages/ResidentialProjectsPage";

export const Route = createFileRoute("/projects/residential/")({
  head: () => ({
    meta: [
      { title: "Residential Projects | Luxury Home Window Furnishings Melbourne | Tiptop Blinds" },
      { name: "description", content: "A boutique development of two high-end, contemporary townhouses featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout." },
      { property: "og:title", content: "Residential Projects | Luxury Home Window Furnishings Melbourne | Tiptop Blinds" },
      { property: "og:description", content: "A boutique development of two high-end, contemporary townhouses featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout." },
    ],
  }),
  component: ResidentialProjectsPage,
});
