import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ArrowLeft, Upload, Eye, ExternalLink, Send } from "lucide-react";
import { nextPublishSlot, slugify, estimateReadTime } from "@/lib/blogSchedule";
import { DateTimePicker } from "@/components/ui/datetime-picker";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

const STATUSES = ["scheduled", "draft", "archived"] as const;

export default function AdminBlogEditor() {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const nav = useNavigate();
  const { user, isAdmin, loading: authLoading } = useAuth();

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("Roller Blinds");
  const [tagsInput, setTagsInput] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [contentHtml, setContentHtml] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [author, setAuthor] = useState("Tiptop Blinds Team");
  const [readTime, setReadTime] = useState(5);
  const [status, setStatus] = useState<typeof STATUSES[number]>("scheduled");
  const [publishAtLocal, setPublishAtLocal] = useState(nextPublishSlot());
  const [showPreview, setShowPreview] = useState(false);
  const [previewAsPublic, setPreviewAsPublic] = useState(false);
  const [scheduleError, setScheduleError] = useState<string>("");
  const [scheduleWarning, setScheduleWarning] = useState<string>("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingSaveOpts, setPendingSaveOpts] = useState<{ previewAfter?: boolean; silent?: boolean } | null>(null);

  useEffect(() => {
    document.title = isNew ? "New Post | Tip Top Blinds" : "Edit Post | Tip Top Blinds";
    if (!authLoading && !user) nav("/auth", { replace: true });
  }, [user, authLoading, isNew, nav]);

  useEffect(() => {
    if (isNew || !isAdmin) return;
    (async () => {
      const { data, error } = await supabase.from("blog_posts").select("*").eq("id", id!).maybeSingle();
      if (error || !data) {
        toast.error(error?.message || "Not found");
        nav("/admin/blog");
        return;
      }
      setTitle(data.title);
      setSlug(data.slug);
      setExcerpt(data.excerpt || "");
      setCategory(data.category || "");
      setTagsInput((data.tags || []).join(", "));
      setFeaturedImage(data.featured_image || "");
      setContentHtml(data.content_html || "");
      setMetaTitle(data.meta_title || "");
      setMetaDescription(data.meta_description || "");
      setAuthor(data.author || "Tiptop Blinds Team");
      setReadTime(data.read_time || 5);
      setStatus(data.status as any);
      // Convert UTC publish_at to local datetime-local format
      const d = new Date(data.publish_at);
      const pad = (n: number) => String(n).padStart(2, "0");
      setPublishAtLocal(
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
      );
      setLoading(false);
    })();
  }, [id, isNew, isAdmin, nav]);

  // Auto-suggest slug from title for new posts
  useEffect(() => {
    if (isNew && title && !slug) setSlug(slugify(title));
  }, [title, isNew, slug]);

  // Schedule validation helpers
  const THIRTY_MINUTES = 30 * 60 * 1000;
  const getScheduleValidation = () => {
    const d = new Date(publishAtLocal);
    if (isNaN(d.getTime())) return { error: "Invalid date selected." };
    const now = new Date();
    if (d < now) return { error: "Cannot schedule a post in the past. Please choose a future date and time." };
    const diff = d.getTime() - now.getTime();
    if (diff <= THIRTY_MINUTES) return { warning: "This post is scheduled within the next 30 minutes. It may go live very soon." };
    return {};
  };

  const validateSchedule = (): boolean => {
    const { error, warning } = getScheduleValidation();
    setScheduleError(error || "");
    setScheduleWarning(warning || "");
    return !error;
  };

  const handleUpload = async (file: File) => {
    setUploading(true);
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}.${ext}`;
    const { error } = await supabase.storage.from("blog-images").upload(path, file, {
      cacheControl: "31536000", upsert: false,
    });
    setUploading(false);
    if (error) { toast.error(error.message); return; }
    const { data } = supabase.storage.from("blog-images").getPublicUrl(path);
    setFeaturedImage(data.publicUrl);
    toast.success("Image uploaded");
  };

  const buildPayload = () => {
    const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
    const publish_at = new Date(publishAtLocal).toISOString();
    const computedReadTime = readTime || estimateReadTime(contentHtml);
    return {
      slug: slug.trim(),
      title: title.trim(),
      excerpt: excerpt.trim(),
      category: category.trim() || "General",
      tags,
      featured_image: featuredImage,
      content_html: contentHtml,
      author,
      meta_title: metaTitle || null,
      meta_description: metaDescription || null,
      read_time: computedReadTime,
      status,
      publish_at,
    };
  };

  const save = (opts?: { previewAfter?: boolean; silent?: boolean }) => {
    if (!title.trim() || !slug.trim()) { toast.error("Title and slug are required"); return null; }
    const { error, warning } = getScheduleValidation();
    setScheduleError(error || "");
    setScheduleWarning(warning || "");
    if (error) { toast.error(error); return null; }
    if (warning) {
      setPendingSaveOpts(opts || {});
      setConfirmOpen(true);
      return null;
    }
    return doSave(opts);
  };

  const doSave = async (opts?: { previewAfter?: boolean; silent?: boolean }) => {
    setSaving(true);
    const payload = buildPayload();

    const { data, error } = isNew
      ? await supabase.from("blog_posts").insert({ ...payload, created_by: user!.id }).select("id, slug").maybeSingle()
      : await supabase.from("blog_posts").update(payload).eq("id", id!).select("id, slug").maybeSingle();
    setSaving(false);
    if (error) { toast.error(error.message); return null; }
    if (!opts?.silent) toast.success(isNew ? "Post created" : "Post saved");
    if (opts?.previewAfter) {
      const url = previewAsPublic ? `/blog/${payload.slug}?preview=1&as=public` : `/blog/${payload.slug}?preview=1`;
      window.open(url, "_blank", "noopener,noreferrer");
      if (isNew && data?.id) nav(`/admin/blog/${data.id}`, { replace: true });
      return data;
    }
    nav("/admin/blog");
    return data;
  };

  const handlePreview = () => save({ previewAfter: true, silent: true });

  const publishNow = async () => {
    if (!title.trim() || !slug.trim()) { toast.error("Title and slug are required"); return; }
    if (!confirm("This will publish the post immediately and make it visible to the public. Continue?")) return;
    setScheduleError("");
    setScheduleWarning("");
    const nowIso = new Date().toISOString();
    // Update local state so the payload uses current time
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setPublishAtLocal(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`);
    setStatus("scheduled");
    setSaving(true);
    const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
    const computedReadTime = readTime || estimateReadTime(contentHtml);
    const payload = {
      slug: slug.trim(),
      title: title.trim(),
      excerpt: excerpt.trim(),
      category: category.trim() || "General",
      tags,
      featured_image: featuredImage,
      content_html: contentHtml,
      author,
      meta_title: metaTitle || null,
      meta_description: metaDescription || null,
      read_time: computedReadTime,
      status: "scheduled",
      publish_at: nowIso,
    };

    const { data, error } = isNew
      ? await supabase.from("blog_posts").insert({ ...payload, created_by: user!.id }).select("id, slug").maybeSingle()
      : await supabase.from("blog_posts").update(payload).eq("id", id!).select("id, slug").maybeSingle();
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Post published");
    const url = previewAsPublic ? `/blog/${payload.slug}?preview=1&as=public` : `/blog/${payload.slug}?preview=1`;
    window.open(url, "_blank", "noopener,noreferrer");
    if (isNew && data?.id) nav(`/admin/blog/${data.id}`, { replace: true });
  };


  if (authLoading || loading) return <Layout><div className="min-h-[60vh]" /></Layout>;
  if (!isAdmin) return <Layout><div className="min-h-[60vh] flex items-center justify-center"><p>Not authorised.</p></div></Layout>;

  return (
    <Layout>
      <section className="pt-28 pb-16 md:pt-36">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <Link to="/admin/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to all posts
          </Link>
          <h1 className="heading-display mb-8">{isNew ? "New Post" : "Edit Post"}</h1>

          <div className="space-y-6">
            <div>
              <Label>Title *</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>URL slug *</Label>
                <Input value={slug} onChange={(e) => setSlug(slugify(e.target.value))} />
                <p className="text-xs text-muted-foreground mt-1">/blog/{slug || "your-slug"}</p>
              </div>
              <div>
                <Label>Category</Label>
                <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Roller Blinds" />
              </div>
            </div>

            <div>
              <Label>Excerpt (1-2 sentences)</Label>
              <Textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} />
            </div>

            <div>
              <Label>Tags (comma separated)</Label>
              <Input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="motorised, melbourne, sheer" />
            </div>

            <div>
              <Label>Featured image</Label>
              <div className="flex gap-2 items-start">
                <Input value={featuredImage} onChange={(e) => setFeaturedImage(e.target.value)} placeholder="https://..." className="flex-1" />
                <Button type="button" variant="outline" disabled={uploading} onClick={() => fileRef.current?.click()}>
                  <Upload className="w-4 h-4 mr-2" />{uploading ? "..." : "Upload"}
                </Button>
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} />
              </div>
              {featuredImage && <img loading="lazy" decoding="async" src={featuredImage} alt="preview" className="mt-3 rounded-sm border border-border max-h-48" />}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label>Body (paste HTML from SearchAtlas)</Label>
                <Button type="button" variant="ghost" size="sm" onClick={() => setShowPreview((v) => !v)}>
                  <Eye className="w-4 h-4 mr-1" />{showPreview ? "Edit" : "Preview"}
                </Button>
              </div>
              {showPreview ? (
                <article className="prose prose-lg max-w-none border border-border rounded-sm p-6 buzzlink-content" dangerouslySetInnerHTML={{ __html: contentHtml }} />
              ) : (
                <Textarea value={contentHtml} onChange={(e) => setContentHtml(e.target.value)} rows={18} className="font-mono text-xs" />
              )}
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label>Author</Label>
                <Input value={author} onChange={(e) => setAuthor(e.target.value)} />
              </div>
              <div>
                <Label>Read time (min)</Label>
                <Input type="number" min={1} value={readTime} onChange={(e) => setReadTime(parseInt(e.target.value) || 1)} />
              </div>
              <div>
                <Label>Status</Label>
                <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-full h-10 border border-input rounded-md px-3 bg-background">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div>
              <Label>Publish date & time (Melbourne local)</Label>
              <DateTimePicker
                value={publishAtLocal}
                onChange={(v) => {
                  setPublishAtLocal(v);
                  setScheduleError("");
                  setScheduleWarning("");
                }}
                minDate={new Date()}
              />
              {scheduleError && (
                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                  <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                  {scheduleError}
                </p>
              )}
              {scheduleWarning && !scheduleError && (
                <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                  <span className="inline-block w-1 h-1 rounded-full bg-amber-500" />
                  {scheduleWarning}
                </p>
              )}
              {!scheduleError && !scheduleWarning && (
                <p className="text-xs text-muted-foreground mt-1">Defaults to next Mon/Wed/Fri at 9:00 AM. Posts only appear publicly once this time has passed and status is "scheduled".</p>
              )}
            </div>

            <div className="border-t border-border pt-6 space-y-4">
              <h3 className="font-medium">SEO (optional overrides)</h3>
              <div>
                <Label>Meta title</Label>
                <Input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} />
              </div>
              <div>
                <Label>Meta description</Label>
                <Textarea value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} rows={2} />
              </div>
            </div>

            <div className="border-t border-border pt-6 space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={previewAsPublic}
                  onChange={(e) => setPreviewAsPublic(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-input"
                />
                <span className="text-sm">
                  <span className="font-medium">Preview as public visitor</span>
                  <span className="block text-muted-foreground text-xs mt-0.5">
                    Confirms drafts and future-scheduled posts stay invisible to anonymous visitors.
                  </span>
                </span>
              </label>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button onClick={() => save()} disabled={saving}>{saving ? "Saving…" : isNew ? "Create Post" : "Save Changes"}</Button>
                <Button type="button" variant="outline" onClick={handlePreview} disabled={saving}>
                  <ExternalLink className="w-4 h-4 mr-2" />Save & Preview Full Page
                </Button>
                <Button type="button" variant="secondary" onClick={publishNow} disabled={saving}>
                  <Send className="w-4 h-4 mr-2" />Publish Now
                </Button>
                <Button variant="ghost" asChild><Link to="/admin/blog">Cancel</Link></Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Short-Notice Schedule</AlertDialogTitle>
            <AlertDialogDescription>
              This post is scheduled for <strong>{new Date(publishAtLocal).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</strong>,
              which is within the next 30 minutes. It may go live very soon. Are you sure you want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setPendingSaveOpts(null)}>Go Back & Edit</AlertDialogCancel>
            <AlertDialogAction onClick={() => { setConfirmOpen(false); doSave(pendingSaveOpts || undefined); }}>
              Yes, Save Anyway
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
}
