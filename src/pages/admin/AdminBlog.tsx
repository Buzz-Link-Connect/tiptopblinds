import { useEffect, useState } from "react";
import { Link, useNavigate } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, ExternalLink, Upload, Send } from "lucide-react";

interface Row {
  id: string;
  slug: string;
  title: string;
  status: string;
  publish_at: string;
  category: string;
  updated_at: string;
}

export default function AdminBlog() {
  const { user, isAdmin, loading } = useAuth();
  const nav = useNavigate();
  const [rows, setRows] = useState<Row[]>([]);
  const [loadingRows, setLoadingRows] = useState(true);

  useEffect(() => {
    document.title = "Manage Blog | Tip Top Blinds";
    if (!loading && !user) nav("/auth", { replace: true });
  }, [user, loading, nav]);

  const load = async () => {
    setLoadingRows(true);
    const { data, error } = await supabase
      .from("blog_posts")
      .select("id,slug,title,status,publish_at,category,updated_at")
      .order("publish_at", { ascending: false });
    if (error) toast.error(error.message);
    else setRows((data as Row[]) || []);
    setLoadingRows(false);
  };

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin]);

  const remove = async (id: string) => {
    if (!confirm("Delete this post permanently?")) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Deleted");
      load();
    }
  };

  const publishNow = async (row: Row) => {
    if (!confirm(`Publish "${row.title}" immediately? It will be visible to the public.`)) return;
    const { error } = await supabase
      .from("blog_posts")
      .update({ status: "scheduled", publish_at: new Date().toISOString() })
      .eq("id", row.id);
    if (error) toast.error(error.message);
    else { toast.success("Published"); load(); }
  };

  if (loading) return <Layout><div className="min-h-[60vh]" /></Layout>;
  if (!isAdmin) {
    return (
      <Layout>
        <section className="min-h-[60vh] flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <h1 className="heading-section mb-4">Not Authorised</h1>
            <p className="text-body mb-6">Your account is signed in but doesn't have admin access. Send your email to your developer to be granted access.</p>
            <p className="text-sm text-muted-foreground">Signed in as: {user?.email}</p>
          </div>
        </section>
      </Layout>
    );
  }

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString("en-AU", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit", timeZone: "Australia/Melbourne",
    });

  const statusBadge = (s: string, publishAt: string) => {
    const live = s === "scheduled" && new Date(publishAt) <= new Date();
    const cls =
      s === "draft" ? "bg-muted text-muted-foreground" :
      s === "archived" ? "bg-muted text-muted-foreground line-through" :
      live ? "bg-foreground text-background" : "bg-secondary text-foreground";
    const label = s === "draft" ? "Draft" : s === "archived" ? "Archived" : live ? "Live" : "Scheduled";
    return <span className={`inline-block px-2 py-0.5 text-xs rounded-sm ${cls}`}>{label}</span>;
  };

  return (
    <Layout>
      <section className="pt-28 pb-16 md:pt-36">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h1 className="heading-display mb-2">Blog Manager</h1>
              <p className="text-muted-foreground">Schedule posts for Mon/Wed/Fri 9am Melbourne — they'll go live automatically.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" asChild>
                <Link to="/admin/blog/bulk"><Upload className="w-4 h-4 mr-2" />Bulk Upload</Link>
              </Button>
              <Button asChild>
                <Link to="/admin/blog/new"><Plus className="w-4 h-4 mr-2" />New Post</Link>
              </Button>
            </div>
          </div>

          {loadingRows ? (
            <p className="text-muted-foreground">Loading…</p>
          ) : rows.length === 0 ? (
            <div className="border border-border p-12 text-center rounded-sm">
              <p className="text-muted-foreground mb-4">No posts yet.</p>
              <Button asChild><Link to="/admin/blog/new">Create your first post</Link></Button>
            </div>
          ) : (
            <div className="border border-border rounded-sm divide-y divide-border">
              {rows.map((r) => (
                <div key={r.id} className="p-4 flex items-center gap-4 flex-wrap">
                  <div className="flex-1 min-w-[200px]">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-medium">{r.title}</h3>
                      {statusBadge(r.status, r.publish_at)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {r.category} · Publishes {fmt(r.publish_at)} · /blog/{r.slug}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/blog/${r.slug}`} target="_blank"><ExternalLink className="w-4 h-4" /></Link>
                    </Button>
                    {!(r.status === "scheduled" && new Date(r.publish_at) <= new Date()) && (
                      <Button variant="ghost" size="sm" onClick={() => publishNow(r)} title="Publish now">
                        <Send className="w-4 h-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/admin/blog/${r.id}`}><Pencil className="w-4 h-4" /></Link>
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => remove(r.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
