// Daily auto-publish blog generator.
// - Picks the next pending topic from blog_topic_queue (highest priority first)
// - Generates a long-form, SEO-optimised Tiptop Blinds article via Lovable AI Gateway
// - Injects 3–5 relevant lifestyle photos as inline <figure> blocks
// - Inserts as a scheduled blog post that auto-publishes when publish_at <= now()
// - Marks the topic as generated
// Triggered daily by pg_cron. Also callable manually via POST.

import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY")!;

// ---------------------------------------------------------------------------
// Topic-relevant image pool. All images are pre-generated landscape lifestyle
// shots that look great at full width and match the reference winter-warmth post.
// Tags are matched (case-insensitive substring) against the topic title +
// primary keyword + category + tags. Each post draws 4 distinct images.
// ---------------------------------------------------------------------------
type ImgRef = { src: string; alt: string };
const W = "/blog/winter-warmth";
const IMG_POOL: { keys: string[]; images: ImgRef[] }[] = [
  {
    keys: ["blockout", "blackout", "winter", "warm", "thermal", "insulat", "double curtain"],
    images: [
      { src: `${W}/hawthorn-blockout-curtains.jpg`, alt: "Wall-to-wall blockout curtains in a modern Melbourne living area" },
      { src: `${W}/berwick-16.jpg`, alt: "Berwick home with blockout curtains creating an insulating barrier" },
      { src: `${W}/mounteliza-24.jpg`, alt: "Floor-to-ceiling blockout curtains in a Melbourne home" },
      { src: `${W}/ercildoune-021.jpg`, alt: "Luxurious full-width blockout curtains in a Melbourne home" },
      { src: `${W}/stkilda-14.jpg`, alt: "St Kilda East residence with blockout curtains closed for warmth" },
      { src: `${W}/telford-26.jpg`, alt: "Blockout curtains in a Telford Melbourne home reducing heat loss" },
      { src: `${W}/hawthorn-20.jpg`, alt: "Hawthorn East home with floor-length blockout curtains" },
      { src: "/blog/curtain-images/05-blockout-buying-guide.jpg", alt: "Blockout curtains buying guide for Melbourne homes" },
      { src: "/blog/curtain-images/07-custom-curtains-cost.jpg", alt: "Custom curtains in a Melbourne home" },
      { src: "/blog/curtain-images/08-winter-warmth.jpg", alt: "Warm Melbourne living room with blockout curtains in winter" },
    ],
  },
  {
    keys: ["sheer curtain", "sheer", "privacy", "layer"],
    images: [
      { src: `${W}/mounteliza-5.jpg`, alt: "Sheer curtains in a Mount Eliza Melbourne home" },
      { src: `${W}/mounteliza-25.jpg`, alt: "Double curtain setup with sheer in front and blockout behind" },
      { src: `${W}/p8318927.jpg`, alt: "Sheer behind a blockout curtain — open view" },
      { src: `${W}/p8318914.jpg`, alt: "Sheer behind a blockout curtain — closed view" },
      { src: `${W}/liberty-7.jpg`, alt: "Soft luxurious drapery with hidden blockout lining" },
      { src: "/blog/curtain-images/01-sheer-curtains-guide.jpg", alt: "Sheer curtains guide for Melbourne homes" },
      { src: "/blog/curtain-images/02-sheer-privacy.jpg", alt: "Sheer curtains providing daytime privacy" },
      { src: "/blog/curtain-images/03-sheer-over-roller.jpg", alt: "Sheer curtains layered over roller blinds" },
      { src: "/blog/curtain-images/04-layer-sheer-blockout.jpg", alt: "Layered sheer and blockout curtains in a Melbourne home" },
    ],
  },
  {
    keys: ["roman blind", "roman"],
    images: [
      { src: `${W}/hawthorn-roman-blinds.jpg`, alt: "Roman blinds with blockout lining in a Hawthorn home" },
      { src: `${W}/telford-28.jpg`, alt: "Decorative drapery with blockout lining in a Telford home" },
      { src: "/blog/curtain-images/09-roman-blinds-guide.jpg", alt: "Roman blinds guide for Melbourne homes" },
      { src: "/blog/curtain-images/10-soft-vs-classic-roman.jpg", alt: "Soft versus classic Roman blinds compared" },
      { src: "/blog/curtain-images/11-roman-insulation.jpg", alt: "Roman blinds adding insulation to a Melbourne window" },
      { src: "/blog/curtain-images/12-roman-vs-roller.jpg", alt: "Roman blinds compared with roller blinds" },
    ],
  },
  {
    keys: ["shutter", "plantation"],
    images: [
      { src: `${W}/elsternwick-plantation-shutters.jpg`, alt: "Plantation shutters on a window in an Elsternwick home" },
      { src: `${W}/liberty-52.jpg`, alt: "Plantation shutters paired with curtains" },
      { src: `${W}/elsternwick-blockout-roller-blind.jpg`, alt: "Blockout roller blind in an Elsternwick home" },
      { src: `${W}/ercildoune-004.jpg`, alt: "Light-filled Melbourne home interior with large glazed windows" },
    ],
  },
  {
    keys: ["roller blind", "roller", "double roller"],
    images: [
      { src: "/blog/blog-rs2-berwick-19.jpg", alt: "Double roller blinds in a modern Berwick Melbourne home" },
      { src: "/blog/blog-rs2-berwick-25.jpg", alt: "Roller blinds paired with sheers in a Melbourne living room" },
      { src: "/blog/blog-rs2-mteliza-35.jpg", alt: "Roller blinds with sheer curtains in a Mount Eliza bedroom" },
      { src: "/blog/blog-rs2-stkilda-8.jpg", alt: "St Kilda East roller blind installation" },
      { src: "/blog/blog-rs2-telford-1.jpg", alt: "Telford roller blinds in a Melbourne living space" },
      { src: "/blog/blog-rs2-berwick-23.jpg", alt: "Roller blinds in a Berwick Melbourne home" },
      { src: "/blog/blog-rs2-berwick-29.jpg", alt: "Modern roller blinds in a Berwick living space" },
      { src: "/blog/blog-rs2-stkilda-9.jpg", alt: "Roller blinds in a St Kilda East Melbourne home" },
      { src: "/blog/roller-blinds-sheer-curtains-mount-eliza.jpg", alt: "Roller blinds with sheer curtains in a Mount Eliza home" },
      { src: `${W}/elsternwick-blockout-roller-blind.jpg`, alt: "Blockout roller blind in an Elsternwick home" },
    ],
  },
];

const FALLBACK_IMAGES: ImgRef[] = [
  { src: `${W}/hero.jpg`, alt: "Tip Top Blinds Melbourne window furnishings" },
  { src: `${W}/ercildoune-004.jpg`, alt: "Light-filled Melbourne home interior" },
  { src: `${W}/hawthorn-blockout-curtains.jpg`, alt: "Modern Melbourne living area with premium window furnishings" },
  { src: `${W}/mounteliza-5.jpg`, alt: "Sheer curtains in a Mount Eliza Melbourne home" },
];

function pickImagesForTopic(topic: Record<string, any>, n = 4, exclude: Set<string> = new Set()): ImgRef[] {
  const haystack = [
    topic.title,
    topic.primary_keyword,
    topic.category,
    ...(topic.tags || []),
  ].filter(Boolean).join(" ").toLowerCase();

  const bucket: ImgRef[] = [];
  const seen = new Set<string>();
  for (const entry of IMG_POOL) {
    if (entry.keys.some((k) => haystack.includes(k))) {
      for (const img of entry.images) {
        if (!seen.has(img.src)) { bucket.push(img); seen.add(img.src); }
      }
    }
  }
  // Prefer images that have not been used by any previous post (no duplicates).
  const freshBucket = bucket.filter((i) => !exclude.has(i.src));
  const freshFallback = FALLBACK_IMAGES.filter((i) => !seen.has(i.src) && !exclude.has(i.src));
  let pool = freshBucket.length >= n ? freshBucket : [...freshBucket, ...freshFallback];
  // If we still don't have enough unique images, fall back to the matched
  // category pool (allowing reuse only as a last resort) so a post always
  // gets relevant pictures.
  if (pool.length < n) {
    const topUp = bucket.length >= n ? bucket : [...bucket, ...FALLBACK_IMAGES.filter((i) => !seen.has(i.src))];
    for (const img of topUp) {
      if (!pool.some((p) => p.src === img.src)) pool.push(img);
    }
  }
  // Shuffle deterministically per-topic-id for variety yet stable on retry
  const seed = (topic.id || topic.title || "").toString();
  const rnd = mulberry32(hashStr(seed));
  const shuffled = pool.slice().sort(() => rnd() - 0.5);
  return shuffled.slice(0, n);
}


function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// AI prompt
// ---------------------------------------------------------------------------
const SYSTEM_PROMPT = `You are Tiptop Blinds' senior content writer. Tiptop is a 65+ year old, family-run Melbourne window-furnishings business with 15,000+ happy customers, 4.3 Google rating, and factory-direct prices.

Voice rules (mandatory):
- 5th-grade reading level. Short sentences. Plain words.
- Helpful, calm, expert. No hype, no salesy adjectives.
- Australian English spelling (colour, fibre, organise, customise).
- Focus on solving the homeowner's problem.
- Never invent products Tiptop doesn't offer. Stay within: roller blinds, double roller blinds, sheer curtains, blockout curtains, double curtains, Roman blinds, plantation shutters, zipscreens, folding arm awnings, external venetians, motorised options.
- Mention "Melbourne" naturally when relevant.

LENGTH (mandatory):
- The article body MUST be between 1,000 and 1,400 words of real prose (excluding HTML tags, FAQs and tldr/takeaways).
- Do NOT pad with fluff — every paragraph must teach something useful.

AI SEARCH OPTIMISATION (mandatory — this is how ChatGPT, Perplexity and Google AI Overviews quote you):
- "tldr": 2–3 plain sentences (40–60 words total) that DIRECTLY answer the article's main question. This is what AI engines extract verbatim, so it must stand alone without context.
- "key_takeaways": exactly 5 short bullet points (8–18 words each), each starting with a strong verb or specific number.
- "comparison": if the topic compares two or more options (e.g. roller vs roman, sheer vs blockout, manual vs motorised), provide a comparison table with 3–5 rows. Otherwise pass null.
- "how_to_steps": if the topic naturally lends itself to a how-to (measuring, choosing, installing, caring), provide 4–7 steps with a clear name + 1-sentence text. Otherwise pass null.

STRUCTURE (mandatory):
- Intro: 2 short paragraphs that name the problem and promise the answer (after the tldr/takeaways the publisher renders).
- 5–7 H2 sections, each with 2–4 short paragraphs (or a short <ul> where it helps).
- Include one H2 called "Quick comparison" or similar with a short <ul> of 4–6 bullet trade-offs.
- After the main body, an H2 "Frequently Asked Questions" followed by 6 H3 questions with 50–80-word answers.
- After every 1–2 H2 sections, insert the literal placeholder line on its own: <!--IMG-->
- The publisher will replace each <!--IMG--> with a real lifestyle photo (figure with caption). Insert 4 of these placeholders, evenly spaced through the body.

SEO rules (mandatory):
- Use the primary keyword in the first paragraph, the meta title, the meta description, AND at least one H2.
- Use related keywords and Melbourne suburb names naturally.
- Internal links: where relevant, link to /products/curtains/sheer-curtains, /products/curtains/double-curtains, /products/blinds/roller-blinds, /products/blinds/double-roller-blinds, /products/blinds/blockout-blinds, /products/curtains/roman-blinds, /products/shutters, /products/awnings, /products/outdoor/zipscreens, /contact using <a href="/path">descriptive anchor text</a>. At least 3 internal links in the body.

Output JSON only, matching this exact shape:
{
  "title": "Article H1 (under 65 chars, includes primary keyword)",
  "meta_title": "Google title tag (under 60 chars, includes primary keyword) | Tiptop",
  "meta_description": "Search snippet under 158 chars, includes primary keyword and a benefit",
  "excerpt": "1–2 sentence summary, 140–180 chars",
  "tldr": "40–60 word direct answer to the main question.",
  "key_takeaways": ["...", "...", "...", "...", "..."],
  "comparison": { "headers": ["Option A","Option B","..."], "rows": [["Feature","Value A","Value B"]] } | null,
  "how_to_steps": [{ "name": "Step name", "text": "One-sentence instruction." }] | null,
  "content_html": "Full body HTML using <p>, <h2>, <h3>, <a>, <strong>, <em>, <ul>, <li>. Include exactly 4 <!--IMG--> placeholder lines spaced through the body. No <h1>, no <html>/<body>, no <script>, no <img> tags (the publisher adds images).",
  "faqs": [{"q":"...","a":"..."}, ...exactly 6 items]
}`;

function slugify(s: string): string {
  return s.toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

async function generatePost(topic: Record<string, any>) {
  const userPrompt = `Write a long-form blog post for Tiptop Blinds.

Topic: ${topic.title}
Primary keyword: ${topic.primary_keyword || topic.title}
Category: ${topic.category}
${topic.outline ? `Outline / key points:\n${topic.outline}` : ""}
${(topic.internal_links?.length) ? `Suggested internal links: ${topic.internal_links.join(", ")}` : ""}

Remember: 1,000–1,400 words of body prose, exactly 4 <!--IMG--> placeholders, 5–7 H2 sections, 5 FAQs. Return JSON only.`;

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${LOVABLE_API_KEY}`,
    },
    body: JSON.stringify({
      model: "google/gemini-2.5-pro",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
    }),
  });
  if (!res.ok) {
    throw new Error(`AI gateway ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content ?? "{}";
  return JSON.parse(raw);
}

function figureHtml(img: ImgRef): string {
  // The .buzzlink-content img CSS already sets width:100%, h:auto — so images
  // render at full natural ratio, never cropped. We add a <figcaption> for SEO.
  const safeAlt = img.alt.replace(/"/g, "&quot;");
  return `<figure class="blog-figure">` +
    `<img src="${img.src}" alt="${safeAlt}" loading="lazy" decoding="async" />` +
    `<figcaption>${safeAlt}</figcaption>` +
    `</figure>`;
}

function injectImages(body: string, images: ImgRef[]): string {
  let i = 0;
  // Replace each <!--IMG--> placeholder with the next image
  let out = body.replace(/<!--\s*IMG\s*-->/gi, () => {
    const img = images[i % images.length];
    i++;
    return figureHtml(img);
  });

  // If the model produced fewer/no placeholders, insert images between H2s
  if (i < Math.min(3, images.length)) {
    const remaining = images.slice(i);
    const parts = out.split(/(?=<h2)/i);
    if (parts.length > 1) {
      // Skip first chunk (intro), distribute remaining images across H2 boundaries
      const step = Math.max(1, Math.floor((parts.length - 1) / (remaining.length + 1)));
      let idx = 0;
      for (let p = 1; p < parts.length && idx < remaining.length; p += step) {
        parts[p] = figureHtml(remaining[idx]) + "\n" + parts[p];
        idx++;
      }
      out = parts.join("");
    } else {
      out += remaining.map(figureHtml).join("\n");
    }
  }
  return out;
}

function escapeHtml(s: string): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tldrBlockHtml(tldr: string, takeaways: string[]): string {
  if (!tldr && (!takeaways || takeaways.length === 0)) return "";
  const tldrHtml = tldr
    ? `<div class="blog-tldr" data-speakable="true">` +
      `<p class="blog-tldr__label"><strong>TL;DR</strong></p>` +
      `<p class="blog-tldr__text">${escapeHtml(tldr)}</p>` +
      `</div>`
    : "";
  const takeawaysHtml = takeaways && takeaways.length
    ? `<div class="blog-takeaways">` +
      `<p class="blog-takeaways__label"><strong>Key takeaways</strong></p>` +
      `<ul>${takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>` +
      `</div>`
    : "";
  return `${tldrHtml}\n${takeawaysHtml}\n`;
}

function comparisonTableHtml(cmp: { headers?: string[]; rows?: string[][] } | null | undefined): string {
  if (!cmp || !Array.isArray(cmp.headers) || !Array.isArray(cmp.rows) || cmp.rows.length === 0) return "";
  const thead = `<thead><tr>${cmp.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>`;
  const tbody = `<tbody>${cmp.rows
    .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody>`;
  return `<div class="blog-comparison-wrap"><table class="blog-comparison">${thead}${tbody}</table></div>`;
}

function buildContentHtml(generated: any, images: ImgRef[], slug: string, title: string): string {
  // Sanitise: strip any model-generated <script>, <h1>, <html>/<body>, and any
  // raw <img> the model may have inserted despite instructions.
  let body = String(generated.content_html || "")
    .replace(/<\/?(html|body|head)[^>]*>/gi, "")
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<img[^>]*>/gi, "");

  body = injectImages(body, images);

  // Append the comparison table (if any) just before the FAQ
  const cmpHtml = comparisonTableHtml(generated.comparison);
  if (cmpHtml) {
    // Insert before the FAQ H2 if present, else at end of body
    const faqIdx = body.search(/<h2[^>]*>\s*(Frequently Asked Questions|FAQ|FAQs)/i);
    if (faqIdx >= 0) {
      body = body.slice(0, faqIdx) + cmpHtml + "\n" + body.slice(faqIdx);
    } else {
      body += "\n" + cmpHtml;
    }
  }

  // Prepend the TL;DR + key takeaways block
  const tldrBlock = tldrBlockHtml(generated.tldr, generated.key_takeaways);

  const cta = `<h2>Talk to Tiptop Blinds — Free In-Home Measure &amp; Quote</h2>` +
    `<p>With <strong>65+ years in business</strong>, a <strong>4.3 Google rating</strong>, and over <strong>15,000+ happy Melbourne customers</strong>, ` +
    `Tiptop Blinds brings factory-direct prices and expert measuring to your door. ` +
    `<a href="/contact">Book a free in-home measure &amp; quote</a> or call <a href="tel:+61395444999">(03) 9544 4999</a>.</p>`;

  // ----- JSON-LD: FAQ + optional HowTo + Speakable -----
  const faqs = Array.isArray(generated.faqs) ? generated.faqs : [];
  const schemas: any[] = [];

  if (faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f: any) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  if (Array.isArray(generated.how_to_steps) && generated.how_to_steps.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: title,
      step: generated.how_to_steps.map((s: any, i: number) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  // Speakable — flags the TL;DR + takeaways as the spoken/voice-answer portion
  // and lets ChatGPT / Google Assistant / Bing surface them as the canonical answer.
  schemas.push({
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: `https://tiptopblinds.com.au/blog/${slug}`,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".blog-tldr", ".blog-takeaways"],
    },
  });

  const schemaScript = schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n");

  return `${tldrBlock}${body}\n${cta}\n${schemaScript}`;
}

async function runOnce(supabase: any) {
  const { data: topics, error: topicErr } = await supabase
    .from("blog_topic_queue")
    .select("*")
    .eq("status", "pending")
    .order("priority", { ascending: true })
    .order("created_at", { ascending: true })
    .limit(1);
  if (topicErr) throw topicErr;
  if (!topics?.length) return { ok: true, message: "No pending topics" };
  const topic = topics[0];

  const generated = await generatePost(topic);

  // Collect every image already used by existing posts (featured + inline)
  // so we never repeat a picture across the blog.
  const usedImages = new Set<string>();
  const { data: priorPosts } = await supabase
    .from("blog_posts")
    .select("featured_image, content_html");
  for (const p of priorPosts || []) {
    if (p.featured_image) usedImages.add(p.featured_image);
    const matches = String(p.content_html || "").matchAll(/<img[^>]+src="([^"]+)"/gi);
    for (const m of matches) usedImages.add(m[1]);
  }

  const images = pickImagesForTopic(topic, 4, usedImages);

  let slug = slugify(generated.title || topic.title);
  const { data: existing } = await supabase
    .from("blog_posts").select("slug").eq("slug", slug).maybeSingle();
  if (existing) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;

  const content_html = buildContentHtml(generated, images, slug, generated.title || topic.title);
  const words = content_html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(5, Math.min(14, Math.round(words / 200)));

  // Prefer a topic-supplied featured image; otherwise use the first picked
  // lifestyle image so the post leads with a great, full-width photo.
  const featured = topic.featured_image && topic.featured_image.trim() !== ""
    ? topic.featured_image
    : images[0].src;

  const publish_at = new Date().toISOString();

  const { error: insErr } = await supabase.from("blog_posts").insert({
    slug,
    title: generated.title,
    excerpt: generated.excerpt,
    category: topic.category || "General",
    tags: topic.tags && topic.tags.length ? topic.tags : [],
    featured_image: featured,
    content_html,
    author: "Tiptop Blinds Team",
    meta_title: generated.meta_title,
    meta_description: generated.meta_description,
    read_time: readTime,
    status: "scheduled",
    publish_at,
  });
  if (insErr) throw insErr;

  await supabase.from("blog_topic_queue").update({
    status: "generated",
    generated_at: new Date().toISOString(),
    generated_slug: slug,
  }).eq("id", topic.id);

  // Fire-and-forget IndexNow ping so Bing/ChatGPT/Copilot index the post within minutes.
  const postUrl = `https://tiptopblinds.com.au/blog/${slug}`;
  try {
    await fetch(`${SUPABASE_URL}/functions/v1/index-now-ping`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${SERVICE_KEY}`,
      },
      body: JSON.stringify({
        urls: [postUrl, "https://tiptopblinds.com.au/blog", "https://tiptopblinds.com.au/"],
      }),
    });
  } catch (e) {
    console.warn("IndexNow ping failed (non-fatal):", String((e as Error).message ?? e));
  }

  return { ok: true, slug, title: generated.title, words, images: images.length, topic_id: topic.id, indexed: postUrl };
}

async function requireAdmin(req: Request): Promise<Response | null> {
  const auth = req.headers.get("Authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const deny = (status: number) =>
    new Response(JSON.stringify({ error: status === 401 ? "Unauthorized" : "Forbidden" }), {
      status, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  if (!token) return deny(401);
  const admin = createClient(SUPABASE_URL, SERVICE_KEY);
  // Scheduled daily run: token stored in a private table, read by pg_cron.
  const { data: cron } = await admin.from("internal_cron_tokens").select("token").eq("name", "daily-blog-publisher").maybeSingle();
  if (cron?.token && token.length === cron.token.length) {
    let diff = 0;
    for (let i = 0; i < token.length; i++) diff |= token.charCodeAt(i) ^ cron.token.charCodeAt(i);
    if (diff === 0) return null;
  }
  const { data: userData, error } = await admin.auth.getUser(token);
  if (error || !userData?.user) return deny(401);
  const { data: isAdmin } = await admin.rpc("has_role", { _user_id: userData.user.id, _role: "admin" });
  if (!isAdmin) return deny(403);
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const denied = await requireAdmin(req);
  if (denied) return denied;

  const supabase = createClient(SUPABASE_URL, SERVICE_KEY);
  try {
    const result = await runOnce(supabase);
    return new Response(JSON.stringify(result, null, 2), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("daily-blog-publisher error", e);
    return new Response(JSON.stringify({ ok: false, error: String((e as Error).message ?? e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
