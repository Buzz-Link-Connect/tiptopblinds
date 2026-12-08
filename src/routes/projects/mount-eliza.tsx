import { createFileRoute } from "@tanstack/react-router";
import MountElizaProjectPage from "@/pages/projects/MountElizaProjectPage";

export const Route = createFileRoute("/projects/mount-eliza")({
  head: () => ({
    meta: [
      { title: "Mount Eliza Coastal Home Project | Tiptop Blinds" },
      { name: "description", content: "A light-filled coastal home by Sky Architect Studio in Mount Eliza VIC, featuring layered S-fold sheers, motorised blockout blinds, and precision detailing across every window by Tiptop Blinds." },
      { property: "og:title", content: "Mount Eliza Coastal Home Project | Tiptop Blinds" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:description", content: "A light-filled coastal home by Sky Architect Studio in Mount Eliza VIC, featuring layered S-fold sheers, motorised blockout blinds, and precision detailing across every window by Tiptop Blinds." },
    ],
  }),
  component: MountElizaProjectPage,
});
