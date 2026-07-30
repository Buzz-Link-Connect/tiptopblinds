import { createFileRoute } from "@tanstack/react-router";
import MalvernProjectPage from "@/pages/projects/MalvernProjectPage";

export const Route = createFileRoute("/projects/malvern")({
  head: () => ({
    meta: [
      { title: "The Malvern Project | Edwardian Heritage Window Furnishings | Tiptop Blinds" },
      { name: "description", content: "A grand double-fronted Edwardian home in Malvern VIC featuring timber plantation shutters, S-fold sheers and tailored pinch-pleat curtains by Tiptop Blinds." },
      { property: "og:title", content: "The Malvern Project | Edwardian Heritage Window Furnishings | Tiptop Blinds" },
      { property: "og:description", content: "A grand double-fronted Edwardian home in Malvern VIC featuring timber plantation shutters, S-fold sheers and tailored pinch-pleat curtains by Tiptop Blinds." },
    ],
  }),
  component: MalvernProjectPage,
});
