import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowLeft, Upload, FileJson, Image as ImageIcon, X } from "lucide-react";
import { nextPublishSlot, slugify, estimateReadTime } from "@/lib/blogSchedule";

interface InputPost {
  title: string;
  content_html?: string;
  contentHtml?: string;
  slug?: string;
  excerpt?: string;
  category?: string;
  tags?: string[] | string;
  featured_image?: string;
  featuredImage?: string;
  author?: string;
  meta_title?: string;
  metaTitle?: string;
  meta_description?: string;
  metaDescription?: string;
  read_time?: number;
  readTime?: number;
  status?: "scheduled" | "draft" | "archived";
  publish_at?: string;
  publishAt?: string;
}

// Advance from a local datetime-local string to the next Mon/Wed/Fri 9am slot
function advanceSlot(localStr: string): string {
  const [datePart] = localStr.split("T");
  const [y, m, d] = datePart.split("-").map(Number);
  const dt = new Date(y, m - 1, d, 9, 0, 0, 0);
  dt.setDate(dt.getDate() + 1);
  return nextPublishSlot(new Date(dt.getTime() - 60_000));
}

function localToIso(local: string): string {
  // Treat as local time (admin's browser TZ)
  return new Date(local).toISOString();
}

export default function AdminBlogBulkUpload() {
  const { user, isAdmin, loading } = useAuth();
  const nav = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLInputElement>(null);
  const [raw, setRaw] = useState("");
  const [autoSchedule, setAutoSchedule] = useState(true);
  const [defaultStatus, setDefaultStatus] = useState<"scheduled" | "draft">("scheduled");
  const [rehostRemote, setRehostRemote] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<{ slug: string; title: string; ok: boolean; msg?: string; image?: string }[]>([]);

  // Lookup by basename, basename without extension, and full provided name (case-insensitive)
  const imageMap = useMemo(() => {
    const m = new Map<string, File>();
    for (const f of images) {
      const name = f.name;
      const base = name.split("/").pop() || name;
      const stem = base.replace(/\.[^.]+$/, "");
      m.set(name.toLowerCase(), f);
      m.set(base.toLowerCase(), f);
      m.set(stem.toLowerCase(), f);
    }
    return m;
  }, [images]);

  useEffect(() => {
    document.title = "Bulk Upload Blog Posts | Tip Top Blinds";
    if (!loading && !user) nav("/auth", { replace: true });
  }, [user, loading, nav]);

  const parsed = useMemo<{ posts?: InputPost[]; error?: string }>(() => {
    if (!raw.trim()) return {};
    try {
      const json = JSON.parse(raw);
      const arr = Array.isArray(json) ? json : Array.isArray(json?.posts) ? json.posts : null;
      if (!arr) return { error: "JSON must be an array of posts (or { posts: [...] })" };
      return { posts: arr as InputPost[] };
    } catch (e: any) {
      return { error: e.message };
    }
  }, [raw]);

  const onFile = async (file: File) => {
    const text = await file.text();
    setRaw(text);
  };

  const onImages = (files: FileList | null) => {
    if (!files) return;
    const next = [...images];
    for (const f of Array.from(files)) {
      if (!next.find((x) => x.name === f.name && x.size === f.size)) next.push(f);
    }
    setImages(next);
  };

  const uploadImageFile = async (file: File, slug: string): Promise<string> => {
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    const path = `${Date.now()}-${slug || slugify(file.name.replace(/\.[^.]+$/, ""))}.${ext}`;
    const { error } = await supabase.storage.from("blog-images").upload(path, file, {
      cacheControl: "31536000",
      upsert: false,
      contentType: file.type || undefined,
    });
    if (error) throw new Error(`image upload: ${error.message}`);
    const { data } = supabase.storage.from("blog-images").getPublicUrl(path);
    return data.publicUrl;
  };

  const resolveImage = async (raw: string, slug: string): Promise<{ url: string; warn?: string }> => {
    const value = (raw || "").trim();
    if (!value) return { url: "" };
    const isUrl = /^https?:\/\//i.test(value);
    // 1) Match against picked files (filename, basename, or stem)
    const local = imageMap.get(value.toLowerCase()) || imageMap.get((value.split("/").pop() || "").toLowerCase());
    if (local) {
      const url = await uploadImageFile(local, slug);
      return { url };
    }
    // 2) Remote URL — optionally re-host via fetch (CORS permitting)
    if (isUrl && rehostRemote) {
      try {
        const res = await fetch(value);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        const ext = (value.split(".").pop() || "jpg").split(/[?#]/)[0].toLowerCase();
        const file = new File([blob], `${slug}.${ext}`, { type: blob.type || "image/jpeg" });
        const url = await uploadImageFile(file, slug);
        return { url };
      } catch (e: any) {
        return { url: value, warn: `rehost failed (${e.message}), kept original URL` };
      }
    }
    // 3) Pass-through URL
    if (isUrl) return { url: value };
    // 4) Filename that didn't match anything
    return { url: "", warn: `no matching image file for "${value}"` };
  };

  const run = async () => {
    if (!parsed.posts) return;
    setRunning(true);
    setResults([]);
    let nextSlot = nextPublishSlot();
    const out: typeof results = [];

    for (const p of parsed.posts) {
      const title = (p.title || "").trim();
      const contentHtml = (p.content_html ?? p.contentHtml ?? "").toString();
      if (!title) {
        out.push({ slug: "", title: "(missing title)", ok: false, msg: "Title required" });
        continue;
      }
      const slug = slugify((p.slug || title).toString());
      const tags = Array.isArray(p.tags)
        ? p.tags
        : typeof p.tags === "string"
          ? p.tags.split(",").map((t) => t.trim()).filter(Boolean)
          : [];

      let publishLocal = (p.publish_at || p.publishAt || "").toString();
      let publishIso: string;
      if (publishLocal) {
        publishIso = new Date(publishLocal).toISOString();
      } else if (autoSchedule) {
        publishIso = localToIso(nextSlot);
        nextSlot = advanceSlot(nextSlot);
      } else {
        publishIso = localToIso(nextPublishSlot());
      }

      let featuredUrl = "";
      let imageWarn: string | undefined;
      try {
        const resolved = await resolveImage((p.featured_image ?? p.featuredImage ?? "").toString(), slug);
        featuredUrl = resolved.url;
        imageWarn = resolved.warn;
      } catch (e: any) {
        imageWarn = e.message;
      }

      const payload = {
        slug,
        title,
        excerpt: (p.excerpt || "").toString(),
        category: (p.category || "General").toString(),
        tags,
        featured_image: featuredUrl,
        content_html: contentHtml,
        author: (p.author || "Tiptop Blinds Team").toString(),
        meta_title: (p.meta_title ?? p.metaTitle) || null,
        meta_description: (p.meta_description ?? p.metaDescription) || null,
        read_time: p.read_time ?? p.readTime ?? estimateReadTime(contentHtml),
        status: p.status || defaultStatus,
        publish_at: publishIso,
        created_by: user!.id,
      };

      const { error } = await supabase.from("blog_posts").insert(payload);
      const msg = [error?.message, imageWarn].filter(Boolean).join(" · ") || undefined;
      out.push({ slug, title, ok: !error, msg, image: featuredUrl });
      setResults([...out]);
    }

    setRunning(false);
    const okCount = out.filter((r) => r.ok).length;
    if (okCount === out.length) toast.success(`Created ${okCount} posts`);
    else toast.warning(`${okCount}/${out.length} created — see results below`);
  };

  if (loading) return <Layout><div className="min-h-[60vh]" /></Layout>;
  if (!isAdmin) return <Layout><div className="min-h-[60vh] flex items-center justify-center"><p>Not authorised.</p></div></Layout>;

  const sample = JSON.stringify(
    [
      {
        title: "Example post title",
        slug: "example-post-title",
        excerpt: "Short summary shown on the blog index.",
        category: "Roller Blinds",
        tags: ["motorised", "melbourne"],
        featured_image: "https://...",
        content_html: "<p>Paste your HTML body here.</p>",
        meta_title: "Optional SEO title",
        meta_description: "Optional SEO description",
        status: "scheduled",
        publish_at: "2026-05-15T09:00",
      },
    ],
    null,
    2,
  );

  return (
    <Layout>
      <section className="pt-28 pb-16 md:pt-36">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <Link to="/admin/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to all posts
          </Link>
          <h1 className="heading-display mb-2">Bulk Upload Posts</h1>
          <p className="text-muted-foreground mb-8">
            Paste or upload a JSON array of posts. Each post needs a <code>title</code> and <code>content_html</code>. For featured images, set <code>featured_image</code> to either an absolute URL or a filename matching one of the images you pick below.
          </p>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="outline" onClick={() => fileRef.current?.click()}>
                <Upload className="w-4 h-4 mr-2" />Load JSON file
              </Button>
              <Button type="button" variant="ghost" onClick={() => setRaw(sample)}>
                <FileJson className="w-4 h-4 mr-2" />Insert sample
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
              />
            </div>

            <div>
              <Label>JSON</Label>
              <Textarea
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                rows={16}
                className="font-mono text-xs"
                placeholder='[ { "title": "...", "content_html": "<p>...</p>" } ]'
              />
              {parsed.error && <p className="text-xs text-destructive mt-1">Parse error: {parsed.error}</p>}
              {parsed.posts && <p className="text-xs text-muted-foreground mt-1">{parsed.posts.length} posts ready.</p>}
            </div>

            <div className="border-t border-border pt-6">
              <div className="flex items-center justify-between mb-2">
                <Label>Featured images ({images.length})</Label>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => imageRef.current?.click()}>
                    <ImageIcon className="w-4 h-4 mr-2" />Pick images
                  </Button>
                  {images.length > 0 && (
                    <Button type="button" variant="ghost" size="sm" onClick={() => setImages([])}>
                      Clear
                    </Button>
                  )}
                </div>
                <input
                  ref={imageRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={(e) => { onImages(e.target.files); e.target.value = ""; }}
                />
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Reference these in your JSON by filename (e.g. <code>"featured_image": "post-1.jpg"</code>). Matching is case-insensitive and works with or without the extension.
              </p>
              {images.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {images.map((f, i) => (
                    <div key={`${f.name}-${i}`} className="relative group border border-border rounded-sm overflow-hidden">
                      <img loading="lazy" decoding="async" src={URL.createObjectURL(f)} alt={f.name} className="w-full h-20 object-cover" />
                      <div className="absolute inset-x-0 bottom-0 bg-background/85 px-1 py-0.5 text-[10px] truncate">{f.name}</div>
                      <button
                        type="button"
                        onClick={() => setImages(images.filter((_, j) => j !== i))}
                        className="absolute top-1 right-1 bg-background/80 hover:bg-background rounded-full p-0.5"
                        aria-label="Remove"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <label className="flex items-start gap-3 cursor-pointer mt-4">
                <input
                  type="checkbox"
                  checked={rehostRemote}
                  onChange={(e) => setRehostRemote(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-input"
                />
                <span className="text-sm">
                  <span className="font-medium">Re-host external URLs in Lovable Cloud storage</span>
                  <span className="block text-muted-foreground text-xs mt-0.5">
                    Fetches each remote <code>featured_image</code> URL and uploads a copy to the blog-images bucket. Falls back to the original URL if blocked by CORS.
                  </span>
                </span>
              </label>
            </div>

            <div className="grid md:grid-cols-2 gap-4 border-t border-border pt-6">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSchedule}
                  onChange={(e) => setAutoSchedule(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-input"
                />
                <span className="text-sm">
                  <span className="font-medium">Auto-schedule Mon/Wed/Fri 9am</span>
                  <span className="block text-muted-foreground text-xs mt-0.5">
                    Posts without <code>publish_at</code> are spaced across upcoming slots.
                  </span>
                </span>
              </label>
              <div>
                <Label>Default status</Label>
                <select
                  value={defaultStatus}
                  onChange={(e) => setDefaultStatus(e.target.value as any)}
                  className="w-full h-10 border border-input rounded-md px-3 bg-background"
                >
                  <option value="scheduled">scheduled</option>
                  <option value="draft">draft</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-border pt-6">
              <Button onClick={run} disabled={!parsed.posts || running}>
                {running ? "Uploading…" : `Upload ${parsed.posts?.length || 0} posts`}
              </Button>
              <Button variant="ghost" asChild><Link to="/admin/blog">Cancel</Link></Button>
            </div>

            {results.length > 0 && (
              <div className="border border-border rounded-sm divide-y divide-border">
                {results.map((r, i) => (
                  <div key={i} className="p-3 flex items-center gap-3 text-sm">
                    <span className={`inline-block px-2 py-0.5 text-xs rounded-sm ${r.ok ? "bg-foreground text-background" : "bg-destructive text-destructive-foreground"}`}>
                      {r.ok ? "OK" : "FAIL"}
                    </span>
                    <span className="flex-1">{r.title} <span className="text-muted-foreground">/ {r.slug}</span></span>
                    {r.image && <img loading="lazy" decoding="async" src={r.image} alt="" className="w-8 h-8 object-cover rounded-sm border border-border" />}
                    {r.msg && <span className={`text-xs ${r.ok ? "text-muted-foreground" : "text-destructive"}`}>{r.msg}</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
