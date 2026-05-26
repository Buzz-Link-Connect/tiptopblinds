// Daily auto-publish blog generator.
// - Picks the next pending topic from blog_topic_queue (highest priority first)
// - Generates a Tiptop Blinds–voiced article via Lovable AI Gateway
// - Inserts as a scheduled blog post that auto-publishes when publish_at <= now()
// - Marks the topic as generated
// Triggered daily by pg_cron. Also callable manually via POST.

import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY")!;

const SYSTEM_PROMPT = `You are Tiptop Blinds' senior content writer. Tiptop is a 65+ year old, family-run Melbourne window-furnishings business with 15,000+ happy customers, 4.3 Google rating, and factory-direct prices.

Voice rules (mandatory):
- 5th-grade reading level. Short sentences. Plain words.
- Helpful, calm, expert. No hype, no salesy adjectives.
- Australian English spelling (colour, fibre, organise).
- Focus on solving the homeowner's problem.
- Never invent products Tiptop doesn't offer. Stay within: roller blinds, double roller blinds, sheer curtains, blockout curtains, double curtains, Roman blinds, plantation shutters, zipscreens, folding arm awnings, external venetians, motorised options.
- Mention "Melbourne" naturally when relevant.

SEO rules (mandatory):
- Use the primary keyword in the first paragraph and at least one H2.
- Include 5 short FAQs (one-paragraph answers, 40–70 words each). Each question repeats keywords naturally.
- Structure: intro (2 short paras), 4–6 H2 sections with 1–3 short paragraphs each, then "Frequently Asked Questions" H2 followed by 5 H3 questions with paragraph answers.
- Internal links: where relevant, link to /sheer-curtains, /blockout-curtains, /roller-blinds, /double-roller-blinds, /roman-blinds, /shutters, /awnings, /zipscreens, /contact using <a href="/path">anchor text</a>.

Output JSON only, matching this exact shape:
{
  "title": "Article H1 (under 65 chars, includes primary keyword)",
  "meta_title": "Google title tag (under 60 chars, includes primary keyword) | Tiptop",
  "meta_description": "Search snippet under 158 chars, includes primary keyword and a benefit",
  "excerpt": "1–2 sentence summary, 140–180 chars",
  "content_html": "Full body HTML using <p>, <h2>, <h3>, <a>, <strong>, <em>, <ul>, <li>. No <h1>, no <html>/<body>, no <script>.",
  "faqs": [{"q":"...","a":"..."}, ...exactly 5 items]
}`;

function slugify(s: string): string {
  return s.toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

async function generatePost(topic: Record<string, any>) {
  const userPrompt = `Write a blog post for Tiptop Blinds.

Topic: ${topic.title}
Primary keyword: ${topic.primary_keyword || topic.title}
Category: ${topic.category}
${topic.outline ? `Outline / key points:\n${topic.outline}` : ""}
${(topic.internal_links?.length) ? `Suggested internal links: ${topic.internal_links.join(", ")}` : ""}

Return JSON only.`;

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Lovable-API-Key": LOVABLE_API_KEY,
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

function buildContentHtml(generated: any): string {
  const cta = `<h2>Talk to Tiptop Blinds — Free In-Home Measure &amp; Quote</h2>` +
    `<p>With <strong>65+ years in business</strong>, a <strong>4.3 Google rating</strong>, and over <strong>15,000+ happy Melbourne customers</strong>, ` +
    `Tiptop Blinds brings factory-direct prices and expert measuring to your door. ` +
    `<a href="/contact">Book a free in-home measure &amp; quote</a> or call <a href="tel:+61395444999">(03) 9544 4999</a>.</p>`;

  const faqs = Array.isArray(generated.faqs) ? generated.faqs : [];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f: any) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const schemaScript = `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`;

  // Sanitise: strip any model-generated <script> tags except our FAQ schema, strip <h1>
  let body = String(generated.content_html || "")
    .replace(/<\/?(html|body|head)[^>]*>/gi, "")
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "");

  return `${body}\n${cta}\n${schemaScript}`;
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

  let slug = slugify(generated.title || topic.title);
  // Ensure uniqueness
  const { data: existing } = await supabase
    .from("blog_posts").select("slug").eq("slug", slug).maybeSingle();
  if (existing) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;

  const content_html = buildContentHtml(generated);
  const readTime = Math.max(4, Math.min(12, Math.round((content_html.replace(/<[^>]+>/g, " ").split(/\s+/).length) / 200)));

  // Publish immediately so the daily cadence is one new post per day.
  const publish_at = new Date().toISOString();

  const { error: insErr } = await supabase.from("blog_posts").insert({
    slug,
    title: generated.title,
    excerpt: generated.excerpt,
    category: topic.category || "General",
    tags: topic.tags && topic.tags.length ? topic.tags : [],
    featured_image: topic.featured_image || "",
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

  return { ok: true, slug, title: generated.title, topic_id: topic.id };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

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
