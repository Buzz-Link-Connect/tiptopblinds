// IndexNow ping — instant indexing for Bing, Yandex (and downstream AI engines
// that source from Bing such as ChatGPT search and Copilot).
//
// Submits one or more URLs to api.indexnow.org so the page is crawled within
// minutes instead of days. Called from daily-blog-publisher after a post is
// inserted, and can be called manually for any URL.
//
// Public key file lives at /<INDEXNOW_KEY>.txt at the site root.

import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const INDEXNOW_KEY = "d514df6655e465c16c1405aee15192e3";
const HOST = "tiptopblinds.com.au";
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    let urls: string[] = [];
    if (req.method === "POST") {
      const body = await req.json().catch(() => ({}));
      if (Array.isArray(body.urls)) urls = body.urls;
      else if (typeof body.url === "string") urls = [body.url];
    } else {
      const u = new URL(req.url).searchParams.get("url");
      if (u) urls = [u];
    }

    urls = urls
      .map((u) => (typeof u === "string" ? u.trim() : ""))
      .filter((u) => u.startsWith(`https://${HOST}/`))
      .slice(0, 100);

    if (urls.length === 0) {
      return new Response(JSON.stringify({ ok: false, error: "No valid URLs" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls,
    };

    const res = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });

    const text = await res.text().catch(() => "");
    return new Response(
      JSON.stringify({ ok: res.ok, status: res.status, submitted: urls, response: text }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: String((e as Error).message ?? e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
