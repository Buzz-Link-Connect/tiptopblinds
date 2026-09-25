import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import heroMobilePicture from "@/assets/hero-mobile.jpg?responsive";

const TITLE = "Blinds, Curtains & Shutters Melbourne | Tip Top Blinds";
const DESCRIPTION =
  "Melbourne's trusted window furnishings specialist. Custom blinds, curtains, shutters & awnings. Free measure & quote. Showroom in Clayton.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      // Mobile LCP image: preload the same responsive WebP the hero renders.
      {
        rel: "preload",
        as: "image",
        imageSrcSet: heroMobilePicture.sources.webp,
        imageSizes: "100vw",
        media: "(max-width: 767px)",
        fetchPriority: "high",
      },
    ],
  }),
  component: Index,
});
