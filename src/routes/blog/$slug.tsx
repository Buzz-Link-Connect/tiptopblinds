import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import BlogPost from "@/pages/BlogPost";
import { seoTitle } from "@/lib/seoTitle";
import { CONSOLIDATED_URLS } from "@/lib/consolidatedUrls";

// Keep fallback titles within 60 characters: keyword first, brand last.
function fitTitle(title: string): string {
  return seoTitle(title);
}

interface PostMeta {
  title: string;
  description?: string;
  image?: string;
  publishedAt?: string;
  updatedAt?: string;
  pageTitle?: string;
  faqs?: { question: string; answer: string }[];
  found: boolean;
}

export const Route = createFileRoute("/blog/$slug")({
  beforeLoad: ({ params }) => {
    const target = CONSOLIDATED_URLS[`/blog/${params.slug}`];
    if (target) throw redirect({ href: target, statusCode: 301 });
  },
  // Runs on the server during SSR so crawlers get real per-post metadata,
  // including posts published from the database rather than static data.
  // ?preview=1 is used by the admin editor to open unpublished drafts.
  loaderDeps: ({ search }) => ({ preview: Boolean((search as Record<string, unknown>).preview) }),
  loader: async ({ params, deps }): Promise<PostMeta> => {
    const { getBlogPostBySlug } = await import("@/data/blogPosts");
    const staticPost = getBlogPostBySlug(params.slug);

    // A static post flagged as an editorial replacement takes precedence over the DB post with the same slug.
    if (staticPost?.editorialReplacement) {
      return {
        title: fitTitle(staticPost.metaTitle || staticPost.title),
        description: staticPost.metaDescription || staticPost.excerpt || undefined,
        image: staticPost.image || undefined,
        publishedAt: staticPost.publishedAt,
        updatedAt: staticPost.updatedAt,
        pageTitle: staticPost.title,
        faqs: staticPost.faqs,
        found: true,
      };
    }

    let dbPost: {
      title?: string | null;
      meta_title?: string | null;
      excerpt?: string | null;
      meta_description?: string | null;
      featured_image?: string | null;
      publish_at?: string | null;
    } | null = null;
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data } = await supabase
        .from("blog_posts")
        .select("title, meta_title, excerpt, meta_description, featured_image, publish_at")
        .eq("slug", params.slug)
        .maybeSingle();
      dbPost = data ?? null;
    } catch {
      dbPost = null;
    }

    if (dbPost) {
      return {
        title: fitTitle(dbPost.meta_title || dbPost.title || "Blog"),
        description: dbPost.meta_description || dbPost.excerpt || undefined,
        image: dbPost.featured_image || undefined,
        publishedAt: dbPost.publish_at ?? undefined,
        found: true,
      };
    }

    if (staticPost) {
      return {
        title: fitTitle(staticPost.metaTitle || staticPost.title),
        description: staticPost.metaDescription || staticPost.excerpt || undefined,
        image: staticPost.image || undefined,
        publishedAt: staticPost.publishedAt,
        updatedAt: staticPost.updatedAt,
        pageTitle: staticPost.title,
        faqs: staticPost.faqs,
        found: true,
      };
    }

    // Unknown slugs must return a real HTTP 404 (admin draft previews excepted).
    if (!deps.preview) throw notFound();
    return { title: "Blog | Tiptop Blinds", found: false };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Blog | Tiptop Blinds" }] };
    }
    if (!loaderData.found) {
      return {
        meta: [
          { title: "Post not found | Tiptop Blinds Blog" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { title, description, image, publishedAt, updatedAt, pageTitle, faqs } = loaderData;
    const slug = params.slug;
    const absImage = image
      ? image.startsWith("http")
        ? image
        : `https://tiptopblinds.com.au${image}`
      : undefined;
    return {
      meta: [
        { title },
        ...(description ? [{ name: "description", content: description }] : []),
        { property: "og:title", content: title },
        ...(description ? [{ property: "og:description", content: description.replace(/Tip Top Blinds/g, "Tiptop Blinds") }] : []),
        { name: "twitter:title", content: title },
        ...(description ? [{ name: "twitter:description", content: description.replace(/Tip Top Blinds/g, "Tiptop Blinds") }] : []),
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(absImage ? [{ property: "og:image", content: absImage }] : []),
        ...(absImage ? [{ name: "twitter:image", content: absImage }] : []),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: pageTitle || title,
            ...(description ? { description } : {}),
            ...(absImage ? { image: [absImage] } : {}),
            ...(publishedAt ? { datePublished: publishedAt, dateModified: updatedAt || publishedAt } : {}),
            author: { "@type": "Organization", name: "Tiptop Blinds Team" },
            publisher: {
              "@type": "Organization",
              name: "Tiptop Blinds",
              url: "https://tiptopblinds.com.au",
            },
            areaServed: { "@type": "City", name: "Melbourne" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://tiptopblinds.com.au/blog" },
              { "@type": "ListItem", position: 3, name: pageTitle || title, item: `https://tiptopblinds.com.au/blog/${slug}` },
            ],
          }),
        },
        ...(faqs && faqs.length > 0
          ? [{
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              }),
            }]
          : []),
      ],
    };
  },
  component: BlogPost,
});
