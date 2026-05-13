// Fetch published blog posts from the Buzzlink (GHL) blog API and normalize
// them to the shape consumed by the website's Blog UI.
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const GHL_BASE = "https://services.leadconnectorhq.com";
const GHL_VERSION = "2021-07-28";

interface NormalizedPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
  tags: string[];
  image: string;
  readTime: number;
  metaTitle?: string;
  metaDescription?: string;
  source: "buzzlink";
}

const stripHtml = (html: string): string => {
  if (!html) return "";
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const slugify = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 120);

const estimateReadTime = (text: string): number => {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 220));
};

const ghlFetch = async (path: string, apiKey: string) => {
  const res = await fetch(`${GHL_BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: GHL_VERSION,
      Accept: "application/json",
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GHL ${path} failed [${res.status}]: ${body.slice(0, 300)}`);
  }
  return res.json();
};

const normalizePost = (p: any): NormalizedPost => {
  const html: string = p.rawHTML || p.content || p.htmlContent || p.body || "";
  const plain = stripHtml(html);
  const title: string = p.title || p.name || "Untitled";
  const slug = p.urlSlug || p.slug || slugify(title);
  const excerptRaw: string = p.description || p.excerpt || plain;
  const excerpt = stripHtml(excerptRaw).slice(0, 220);
  const publishedAt =
    p.publishedAt ||
    p.publishDate ||
    p.publishedDate ||
    p.createdAt ||
    new Date().toISOString();
  const updatedAt = p.updatedAt || p.lastModified || publishedAt;
  const image: string =
    p.imageUrl ||
    p.featuredImage ||
    p.coverImage ||
    p.image ||
    "/blog/roller-blinds-sheer-curtains-bedroom.jpg";
  const tags: string[] = Array.isArray(p.tags)
    ? p.tags.map((t: any) => (typeof t === "string" ? t : t?.name)).filter(Boolean)
    : [];
  const category: string =
    (Array.isArray(p.categories) && (p.categories[0]?.name || p.categories[0])) ||
    p.category ||
    tags[0] ||
    "Insights";

  return {
    slug,
    title,
    excerpt,
    content: html,
    author: p.author || "Tiptop Blinds Team",
    publishedAt,
    updatedAt,
    category: typeof category === "string" ? category : "Insights",
    tags,
    image,
    readTime: estimateReadTime(plain),
    metaTitle: p.seoTitle || `${title} | Tip Top Blinds`,
    metaDescription: p.seoDescription || excerpt,
    source: "buzzlink",
  };
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get("GHL_API_KEY");
    const locationId = Deno.env.get("GHL_LOCATION_ID");
    if (!apiKey) throw new Error("GHL_API_KEY is not configured");
    if (!locationId) throw new Error("GHL_LOCATION_ID is not configured");

    // PROBE mode: try multiple GHL endpoint variants and return raw responses.
    if (new URL(req.url).searchParams.get("probe") === "1") {
      const blogId = new URL(req.url).searchParams.get("blogId") || "tbbYOLxuZyUQSYji1Ahs";
      const variants = [
        `/blogs/posts?locationId=${locationId}&blogId=${blogId}&limit=50&offset=0`,
        `/blogs/posts/all?locationId=${locationId}&blogId=${blogId}&limit=50&offset=0&status=PUBLISHED`,
        `/blogs/posts/all?locationId=${locationId}&blogId=${blogId}&limit=50&offset=0&status=published`,
        `/blogs/posts?locationId=${locationId}&blogId=${blogId}&limit=50&offset=0&status=PUBLISHED`,
        `/blogs/${blogId}/posts?locationId=${locationId}&limit=50&offset=0`,
        `/blogs/site/${blogId}/posts?locationId=${locationId}&limit=50&offset=0`,
      ];
      const results: any[] = [];
      for (const v of variants) {
        try {
          const r = await fetch(`${GHL_BASE}${v}`, {
            headers: { Authorization: `Bearer ${apiKey}`, Version: GHL_VERSION, Accept: "application/json" },
          });
          const text = await r.text();
          results.push({ path: v, status: r.status, body: text.slice(0, 500) });
        } catch (e) {
          results.push({ path: v, error: String(e) });
        }
      }
      return new Response(JSON.stringify(results, null, 2), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 1) List all blog sites for the location.
    const blogsRes = await ghlFetch(
      `/blogs/site/all?locationId=${locationId}&limit=50&skip=0`,
      apiKey,
    );
    const blogs: any[] = blogsRes.data || blogsRes.blogs || blogsRes.sites || [];

    const debug = new URL(req.url).searchParams.get("debug") === "1";
    const debugInfo: any = { blogsRaw: blogsRes, blogIds: [] as string[], postsRaw: [] as any[] };

    // 2) Fetch posts for each blog and merge.
    const allPosts: NormalizedPost[] = [];
    for (const blog of blogs) {
      const blogId = blog._id || blog.id || blog.blogId;
      if (!blogId) continue;
      debugInfo.blogIds.push(blogId);
      try {
        const postsRes = await ghlFetch(
          `/blogs/posts/all?locationId=${locationId}&blogId=${blogId}&limit=50&offset=0&status=PUBLISHED`,
          apiKey,
        );
        if (debug) debugInfo.postsRaw.push({ blogId, postsRes });
        const posts: any[] = postsRes.blogs || postsRes.blogPosts || postsRes.data || postsRes.posts || [];
        for (const p of posts) {
          // Only include published posts.
          const status = (p.status || "").toString().toLowerCase();
          if (status && status !== "published" && status !== "publish") continue;
          allPosts.push(normalizePost(p));
        }
      } catch (err) {
        console.error("blog posts fetch failed", blogId, err);
        if (debug) debugInfo.postsRaw.push({ blogId, error: String(err) });
      }
    }

    if (debug) {
      return new Response(JSON.stringify(debugInfo, null, 2), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    allPosts.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

    return new Response(
      JSON.stringify({ posts: allPosts, count: allPosts.length }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=300",
        },
        status: 200,
      },
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("fetch-buzzlink-blog error:", message);
    return new Response(
      JSON.stringify({ posts: [], count: 0, error: message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200, // soft-fail so the UI just renders existing posts
      },
    );
  }
});
