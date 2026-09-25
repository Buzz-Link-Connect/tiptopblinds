import { createFileRoute } from "@tanstack/react-router";
import MalvernProjectPage from "@/pages/projects/MalvernProjectPage";

export const Route = createFileRoute("/projects/malvern")({
  head: () => ({
    meta: [
      { title: "Malvern Edwardian Home Project | Tip Top Blinds" },
      { name: "description", content: "A grand double-fronted Edwardian home in Malvern VIC featuring timber plantation shutters, S-fold sheers and tailored pinch-pleat curtains by Tiptop Blinds." },
      { property: "og:title", content: "Malvern Edwardian Home Project | Tip Top Blinds" },
      { property: "og:description", content: "A grand double-fronted Edwardian home in Malvern VIC featuring timber plantation shutters, S-fold sheers and tailored pinch-pleat curtains by Tiptop Blinds." },
    ],
  }),
  component: MalvernProjectPage,
});
