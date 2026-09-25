import { createFileRoute } from "@tanstack/react-router";
import GlenWaverleyProjectPage from "@/pages/projects/GlenWaverleyProjectPage";

export const Route = createFileRoute("/projects/glen-waverley")({
  head: () => ({
    meta: [
      { title: "Glen Waverley Motorised Sheers Project | Tip Top Blinds" },
      { name: "description", content: "Glen Waverley Boutique Homes build featuring six-metre motorised sheer curtains, automated roller blinds, and precision Molex motorisation cabling planned from drawings by Tiptop Blinds." },
      { property: "og:title", content: "Glen Waverley Motorised Sheers Project | Tip Top Blinds" },
      { property: "og:description", content: "Glen Waverley Boutique Homes build featuring six-metre motorised sheer curtains, automated roller blinds, and precision Molex motorisation cabling planned from drawings by Tiptop Blinds." },
    ],
  }),
  component: GlenWaverleyProjectPage,
});
