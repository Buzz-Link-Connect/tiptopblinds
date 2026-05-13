// Fetch published Buzzlink blog posts via the public RSS feed and normalize
// them to the shape consumed by the website's Blog UI. RSS includes the full
// HTML body in <content:encoded>, which the GHL API key auth doesn't expose.
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const RSS_URL =
  "https://rss-link.com/feed/Lox7GtIURq3tZ8yiUInz?blogId=tbbYOLxuZyUQSYji1Ahs&limit=25&loadContent=true";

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

const stripHtml = (html: string): string =>
  (html || "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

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

// Decode common HTML entities found in RSS attribute values.
const decodeEntities = (s: string): string =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");

// Extract CDATA or plain text content from an XML tag.
const extractTag = (xml: string, tag: string): string | null => {
  const re = new RegExp(
    `<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`,
    "i",
  );
  const m = xml.match(re);
  if (!m) return null;
  let v = m[1].trim();
  const cdata = v.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  if (cdata) v = cdata[1];
  return v;
};

const extractAllTags = (xml: string, tag: string): string[] => {
  const re = new RegExp(
    `<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`,
    "gi",
  );
  const out: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null) {
    let v = m[1].trim();
    const cdata = v.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
    if (cdata) v = cdata[1];
    out.push(v);
  }
  return out;
};

// Pull <item>…</item> blocks out of the RSS XML.
const splitItems = (xml: string): string[] => {
  const out: string[] = [];
  const re = /<item>([\s\S]*?)<\/item>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null) out.push(m[1]);
  return out;
};

// Find the first <img src="…"> inside an HTML body.
const firstImage = (html: string): string | null => {
  const m = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? decodeEntities(m[1]) : null;
};

// Slug derived from the GHL post link, e.g. /post/featured-motorised-zipscreen
const slugFromLink = (link: string): string | null => {
  try {
    const u = new URL(link);
    const parts = u.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || null;
  } catch {
    return null;
  }
};

const parseItem = (xml: string): NormalizedPost | null => {
  const title = (extractTag(xml, "title") || "").trim();
  if (!title) return null;
  const link = extractTag(xml, "link") || "";
  const guid = extractTag(xml, "guid") || link;
  const description = extractTag(xml, "description") || "";
  const contentHtml =
    extractTag(xml, "content:encoded") || description || "";
  const pubDate = extractTag(xml, "pubDate") || new Date().toISOString();
  const categories = extractAllTags(xml, "category").filter(Boolean);

  const slug = slugFromLink(link) || slugFromLink(guid) || slugify(title);
  const plain = stripHtml(contentHtml || description);
  const excerpt = stripHtml(description) || plain.slice(0, 220);
  const image =
    firstImage(contentHtml) ||
    "/blog/roller-blinds-sheer-curtains-bedroom.jpg";

  return {
    slug,
    title,
    excerpt: excerpt.slice(0, 220),
    content: contentHtml,
    author: "Tiptop Blinds Team",
    publishedAt: new Date(pubDate).toISOString(),
    updatedAt: new Date(pubDate).toISOString(),
    category: categories[0] || "Insights",
    tags: categories,
    image,
    readTime: estimateReadTime(plain),
    metaTitle: `${title} | Tip Top Blinds`,
    metaDescription: excerpt.slice(0, 160),
    source: "buzzlink",
  };
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const res = await fetch(RSS_URL, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    });
    if (!res.ok) {
      throw new Error(`RSS fetch failed [${res.status}]`);
    }
    const xml = await res.text();
    const items = splitItems(xml);
    const posts = items
      .map(parseItem)
      .filter((p): p is NormalizedPost => p !== null)
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() -
          new Date(a.publishedAt).getTime(),
      );

    return new Response(
      JSON.stringify({ posts, count: posts.length }),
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
        status: 200,
      },
    );
  }
});
