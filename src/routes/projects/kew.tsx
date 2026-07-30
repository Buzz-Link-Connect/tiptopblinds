import { createFileRoute } from "@tanstack/react-router";
import KewProjectPage from "@/pages/projects/KewProjectPage";

export const Route = createFileRoute("/projects/kew")({
  head: () => ({
    meta: [
      { title: "Kew House Project | RAIA Short-Listed Residence | Tiptop Blinds" },
      { name: "description", content: "A RAIA short-listed residence in Kew VIC by architect Bojan Simic, featuring whole-home motorised S-fold linen sheer curtains, 6-metre void installations and outdoor Zipscreen blinds by Tiptop Blinds." },
      { property: "og:title", content: "Kew House Project | RAIA Short-Listed Residence | Tiptop Blinds" },
      { property: "og:description", content: "A RAIA short-listed residence in Kew VIC by architect Bojan Simic, featuring whole-home motorised S-fold linen sheer curtains, 6-metre void installations and outdoor Zipscreen blinds by Tiptop Blinds." },
    ],
  }),
  component: KewProjectPage,
});
