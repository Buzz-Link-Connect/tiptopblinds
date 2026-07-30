import { createFileRoute } from "@tanstack/react-router";
import HawthornEastProjectPage from "@/pages/projects/HawthornEastProjectPage";

export const Route = createFileRoute("/projects/hawthorn-east")({
  head: () => ({
    meta: [
      { title: "Hawthorn East Project | Studio Mira Renovation with Layered Window Furnishings | Tiptop Blinds" },
      { name: "description", content: "A full-scale Studio Mira renovation in Hawthorn East featuring decorative rods with S-fold sheers, bonded pelmets, puddling linen drapery, and layered window furnishings throughout by Tiptop Blinds." },
      { property: "og:title", content: "Hawthorn East Project | Studio Mira Renovation with Layered Window Furnishings | Tiptop Blinds" },
      { property: "og:description", content: "A full-scale Studio Mira renovation in Hawthorn East featuring decorative rods with S-fold sheers, bonded pelmets, puddling linen drapery, and layered window furnishings throughout by Tiptop Blinds." },
    ],
  }),
  component: HawthornEastProjectPage,
});
