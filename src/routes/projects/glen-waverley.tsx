import { createFileRoute } from "@tanstack/react-router";
import GlenWaverleyProjectPage from "@/pages/projects/GlenWaverleyProjectPage";

export const Route = createFileRoute("/projects/glen-waverley")({
  head: () => ({
    meta: [
      { title: "Glen Waverley Project | Six-Metre Void Motorised Sheers & Roller Blinds | Tiptop Blinds" },
      { name: "description", content: "Glen Waverley Boutique Homes build featuring six-metre motorised sheer curtains, automated roller blinds, and precision Molex motorisation cabling planned from drawings by Tiptop Blinds." },
      { property: "og:title", content: "Glen Waverley Project | Six-Metre Void Motorised Sheers & Roller Blinds | Tiptop Blinds" },
      { property: "og:description", content: "Glen Waverley Boutique Homes build featuring six-metre motorised sheer curtains, automated roller blinds, and precision Molex motorisation cabling planned from drawings by Tiptop Blinds." },
    ],
  }),
  component: GlenWaverleyProjectPage,
});
