import { createFileRoute } from "@tanstack/react-router";
import GlenIrisProjectPage from "@/pages/projects/GlenIrisProjectPage";

export const Route = createFileRoute("/projects/glen-iris")({
  head: () => ({
    meta: [
      { title: "Glen Iris Project | Custom Thomas Archer Home with Motorised Sheers & Roller Blinds | Tiptop Blinds" },
      { name: "description", content: "A breathtaking Thomas Archer custom home in Glen Iris featuring motorised void sheers, wall-to-wall living curtains, PVC bathroom shutters, and wrapped base rails on every roller blind by Tiptop Blinds." },
      { property: "og:title", content: "Glen Iris Project | Custom Thomas Archer Home with Motorised Sheers & Roller Blinds | Tiptop Blinds" },
      { property: "og:description", content: "A breathtaking Thomas Archer custom home in Glen Iris featuring motorised void sheers, wall-to-wall living curtains, PVC bathroom shutters, and wrapped base rails on every roller blind by Tiptop Blinds." },
    ],
  }),
  component: GlenIrisProjectPage,
});
