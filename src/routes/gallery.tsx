import { createFileRoute } from "@tanstack/react-router";
import Gallery from "@/pages/Gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Roller Blinds, Curtains & Awnings Melbourne | Tiptop Blinds" },
      { name: "description", content: "See real blinds, curtains, shutters and awnings we have made and installed in Melbourne homes. Get ideas, then book a free measure & quote." },
      { property: "og:title", content: "Gallery | Roller Blinds, Curtains & Awnings Melbourne | Tiptop Blinds" },
      { property: "og:description", content: "See real blinds, curtains, shutters and awnings we have made and installed in Melbourne homes. Get ideas, then book a free measure & quote." },
    ],
  }),
  component: Gallery,
});
