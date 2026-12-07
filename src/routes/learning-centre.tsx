import { createFileRoute } from "@tanstack/react-router";
import LearningCentrePage from "@/pages/LearningCentrePage";

const title = "Learning Centre | Blinds & Curtains Answers | Tiptop Blinds";
const description =
  "Honest answers on blind and curtain costs, common problems, comparisons, reviews and the best options for each room, plus real Melbourne projects.";

export const Route = createFileRoute("/learning-centre")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://tiptopblinds.com.au/learning-centre" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://tiptopblinds.com.au/learning-centre" }],
  }),
  component: LearningCentrePage,
});
