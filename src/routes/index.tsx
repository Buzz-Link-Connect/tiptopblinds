import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import heroMobilePicture from "@/assets/hero-mobile.jpg?w=480;800&format=webp&quality=78&as=picture";

const TITLE = "Blinds, Curtains & Shutters Melbourne | Tiptop Blinds";
const DESCRIPTION =
  "Custom roller blinds in Melbourne. Choose blockout, sunscreen or motorised blinds at factory direct prices. Book a free measure and quote. Visit our Clayton showroom.";

export const Route = createFileRoute("/")({
  loader: async () => {
    const { blogPosts } = await import("@/data/blogPosts");
    return {
      recentPosts: blogPosts.slice(0, 3).map(({ slug, title, image, category, publishedAt, readTime }) =>
        ({ slug, title, image, category, publishedAt, readTime })),
    };
  },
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
