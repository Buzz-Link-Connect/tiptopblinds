import { createFileRoute } from "@tanstack/react-router";
import CaulfieldNorthProjectPage from "@/pages/projects/CaulfieldNorthProjectPage";

export const Route = createFileRoute("/projects/caulfield-north")({
  head: () => ({
    meta: [
      { title: "Caulfield North Residence | Tom Coroneos Architectural Home | Tiptop Blinds" },
      { name: "description", content: "A striking contemporary home in Caulfield North VIC by Tom Coroneos with soaring voids wrapped in sheers, double curtain bedrooms, curved walk-in robe tracks, and statement staircase plantation shutters by Tiptop Blinds." },
      { property: "og:title", content: "Caulfield North Residence | Tom Coroneos Architectural Home | Tiptop Blinds" },
      { property: "og:description", content: "A striking contemporary home in Caulfield North VIC by Tom Coroneos with soaring voids wrapped in sheers, double curtain bedrooms, curved walk-in robe tracks, and statement staircase plantation shutters by Tiptop Blinds." },
    ],
  }),
  component: CaulfieldNorthProjectPage,
});
