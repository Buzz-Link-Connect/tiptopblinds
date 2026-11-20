import { createFileRoute } from "@tanstack/react-router";
import DoubleCurtainsPage from "@/pages/DoubleCurtainsPage";
import heroDesktop from "@/assets/double-curtains/hero-banner-new-desktop.jpg?responsive";
import heroMobile from "@/assets/double-curtains/hero-banner-new-mobile.jpg?responsive";

export const Route = createFileRoute("/products/curtains/double-curtains")({
  head: () => ({
    meta: [
      { title: "Double Curtains Melbourne | Sheer & Blockout | Tiptop Blinds" },
      { name: "description", content: "Premium double curtains combining sheer and blockout layers. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Double Curtains Melbourne | Sheer & Blockout | Tiptop Blinds" },
      { property: "og:description", content: "Premium double curtains combining sheer and blockout layers. Custom made and installed across Melbourne." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", imageSrcSet: heroMobile.sources.webp, imageSizes: "100vw", media: "(max-width: 767px)", fetchPriority: "high" },
      { rel: "preload", as: "image", imageSrcSet: heroDesktop.sources.webp, imageSizes: "100vw", media: "(min-width: 768px)", fetchPriority: "high" },
    ],
  }),
  component: DoubleCurtainsPage,
});
