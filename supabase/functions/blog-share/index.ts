// Crawler-friendly OpenGraph endpoint for blog posts.
//
// Why this exists:
// The public site is a client-rendered SPA. Social crawlers (Facebook,
// LinkedIn, GBP, etc.) do NOT execute JavaScript, so the per-post og:image
// that BlogPost.tsx sets at runtime is never seen — crawlers only read the
// static index.html, which carries a single generic image. The result is the
// "no picture" link previews the user reported.
//
// This function server-renders a tiny HTML document with the CORRECT per-post
// OpenGraph + Twitter Card tags (using one of the post's own images) and then
// redirects real human visitors straight to the article. Crawlers read the
// meta tags; people land on the blog post.
//
// Share URL format:
//   https://<project>.supabase.co/functions/v1/blog-share/<slug>
//   (or ?slug=<slug>)

import { createClient } from "npm:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SITE = "https://tiptopblinds.com.au";

function escapeHtml(s: string): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function absolute(src: string): string {
  if (!src) return "";
  if (src.startsWith("http")) return src;
  return `${SITE}${src.startsWith("/") ? "" : "/"}${src}`;
}

// Pull the first image out of the post body if there's no featured image.
function firstBodyImage(html: string): string | null {
  const m = String(html || "").match(/<img[^>]+src="([^"]+)"/i);
  return m ? m[1] : null;
}

function getSlug(req: Request): string | null {
  const url = new URL(req.url);
  const qs = url.searchParams.get("slug");
  if (qs) return qs.trim();
  // /functions/v1/blog-share/<slug>
  const parts = url.pathname.split("/").filter(Boolean);
  const idx = parts.indexOf("blog-share");
  if (idx >= 0 && parts[idx + 1]) return decodeURIComponent(parts[idx + 1]);
  return null;
}

Deno.serve(async (req) => {
  const slug = getSlug(req);
  const target = slug ? `${SITE}/blog/${slug}` : `${SITE}/blog`;

  if (!slug) {
    return Response.redirect(target, 302);
  }

  const supabase = createClient(SUPABASE_URL, SERVICE_KEY);
  const { data: post } = await supabase
    .from("blog_posts")
    .select("slug,title,excerpt,meta_title,meta_description,featured_image,content_html")
    .eq("slug", slug)
    .eq("status", "scheduled")
    .lte("publish_at", new Date().toISOString())
    .maybeSingle();

  // Unknown slug -> just send the visitor to the blog post URL anyway.
  if (!post) {
    return Response.redirect(target, 302);
  }

  const title = post.meta_title || post.title || "Tip Top Blinds";
  const description =
    post.meta_description || post.excerpt || "Premium window furnishings in Melbourne.";
  const image = absolute(
    post.featured_image || firstBodyImage(post.content_html) || "/blog/winter-warmth/hero.jpg",
  );
  const canonical = `${SITE}/blog/${post.slug}`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}" />
<link rel="canonical" href="${canonical}" />

<meta property="og:type" content="article" />
<meta property="og:site_name" content="Tip Top Blinds" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${escapeHtml(image)}" />
<meta property="og:image:secure_url" content="${escapeHtml(image)}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${escapeHtml(post.title || title)}" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(title)}" />
<meta name="twitter:description" content="${escapeHtml(description)}" />
<meta name="twitter:image" content="${escapeHtml(image)}" />

<meta http-equiv="refresh" content="0; url=${canonical}" />
<script>window.location.replace(${JSON.stringify(canonical)});</script>
</head>
<body>
<p>Redirecting to <a href="${canonical}">${escapeHtml(title)}</a>…</p>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=600",
    },
  });
});
