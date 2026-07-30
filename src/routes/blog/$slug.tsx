import { createFileRoute } from "@tanstack/react-router";
import BlogPost from "@/pages/BlogPost";
import { getBlogPostBySlug } from "@/data/blogPosts";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = getBlogPostBySlug(params.slug);
    if (!post) {
      return {
        meta: [
          { title: "Post not found | Tip Top Blinds Blog" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = post.metaTitle || `${post.title} | Tip Top Blinds Blog`;
    const description = post.metaDescription || post.excerpt;
    const image = post.image?.startsWith("http")
      ? post.image
      : post.image
        ? `https://tiptopblinds.com.au${post.image}`
        : undefined;
    return {
      meta: [
        { title },
        ...(description ? [{ name: "description", content: description }] : []),
        { property: "og:title", content: title },
        ...(description ? [{ property: "og:description", content: description }] : []),
        { property: "og:type", content: "article" },
        ...(image ? [{ property: "og:image", content: image }] : []),
        ...(image ? [{ name: "twitter:image", content: image }] : []),
      ],
    };
  },
  component: BlogPost,
});
