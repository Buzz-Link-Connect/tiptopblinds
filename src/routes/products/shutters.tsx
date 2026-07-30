import { createFileRoute } from "@tanstack/react-router";
import ShuttersPage from "@/pages/ShuttersPage";

export const Route = createFileRoute("/products/shutters")({
  head: () => ({
    meta: [
      { title: "Plantation Shutters Melbourne | Custom Shutters | Tip Top Blinds" },
      { name: "description", content: "Premium PVC and basswood plantation shutters. Waterproof options for bathrooms, custom made and professionally installed across Melbourne" },
      { property: "og:title", content: "Plantation Shutters Melbourne | Custom Shutters | Tip Top Blinds" },
      { property: "og:description", content: "Premium PVC and basswood plantation shutters. Waterproof options for bathrooms, custom made and professionally installed across Melbourne" },
    ],
  }),
  component: ShuttersPage,
});
