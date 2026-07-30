import { createFileRoute } from "@tanstack/react-router";
import ZipScreensPage from "@/pages/ZipScreensPage";

export const Route = createFileRoute("/products/outdoor/zipscreens")({
  head: () => ({
    meta: [
      { title: "Zipscreen Blinds Melbourne | Outdoor Blinds Installed | Tip Top Blinds" },
      { name: "description", content: "Premium Zipscreen outdoor blinds with wind-rated channel-guided zip track system. UV protection, motorisation options, custom made and installed across Melbourne — Hawthorn, Kew, Brighton, Glen Waverley, Toorak, Caulfield, Mt Eliza and surrounding suburbs." },
      { property: "og:title", content: "Zipscreen Blinds Melbourne | Outdoor Blinds Installed | Tip Top Blinds" },
      { property: "og:description", content: "Premium Zipscreen outdoor blinds with wind-rated channel-guided zip track system. UV protection, motorisation options, custom made and installed across Melbourne — Hawthorn, Kew, Brighton, Glen Waverley, Toorak, Caulfield, Mt Eliza and surrounding suburbs." },
    ],
  }),
  component: ZipScreensPage,
});
