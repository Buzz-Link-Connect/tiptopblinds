// One-time seed function for the curtains/Romans blog batch.
// Reads posts.json, upserts each into blog_posts using the service role.
// Each post is scheduled `day_offset` days from now so they auto-publish daily.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import posts from "./posts.json" with { type: "json" };

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

async function requireAdmin(req: Request): Promise<Response | null> {
  const auth = req.headers.get("Authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const deny = (status: number) =>
    new Response(JSON.stringify({ error: status === 401 ? "Unauthorized" : "Forbidden" }), {
      status, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  if (!token) return deny(401);
  const admin = createClient(SUPABASE_URL, SERVICE_KEY);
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
  const now = Date.now();
  const results: Array<{ slug: string; ok: boolean; error?: string }> = [];

  for (const p of posts as Array<Record<string, any>>) {
    const publish_at = new Date(now + p.day_offset * 86400 * 1000).toISOString();
    const { error } = await supabase
      .from("blog_posts")
      .upsert(
        {
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          category: p.category,
          tags: p.tags,
          featured_image: p.featured_image,
          content_html: p.content_html,
          author: "Tiptop Blinds Team",
          meta_title: p.meta_title,
          meta_description: p.meta_description,
          read_time: p.read_time,
          status: "scheduled",
          publish_at,
        },
        { onConflict: "slug" },
      );
    results.push({ slug: p.slug, ok: !error, error: error?.message });
  }

  return new Response(
    JSON.stringify({ count: results.length, results }, null, 2),
    { headers: { ...corsHeaders, "Content-Type": "application/json" } },
  );
});
