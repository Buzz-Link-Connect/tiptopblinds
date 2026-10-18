import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { BlogPost } from "@/data/blogPosts";

export interface DbBlogPost extends BlogPost {
  source: "db";
  contentHtml: string;
  status: string;
  publishAtRaw: string;
}

function rowToPost(row: any): DbBlogPost {
  return {
    source: "db",
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt || "",
    content: "", // markdown not used
    contentHtml: row.content_html || "",
    author: row.author || "Tiptop Blinds Team",
    publishedAt: row.publish_at,
    updatedAt: row.updated_at,
    category: row.category || "General",
    tags: row.tags || [],
    image: row.featured_image || "",
    readTime: row.read_time || 5,
    metaTitle: row.meta_title || undefined,
    metaDescription: row.meta_description || undefined,
    status: row.status || "draft",
    publishAtRaw: row.publish_at,
  };
}

export function useDbBlogPosts() {
  const [posts, setPosts] = useState<DbBlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("publish_at", { ascending: false });
      if (cancelled) return;
      if (!error && data) setPosts(data.map(rowToPost));
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { posts, loading };
}

export function mergePosts<T extends { slug: string; publishedAt: string }>(
  staticPosts: T[],
  dbPosts: T[],
): T[] {
  // DB posts take precedence over static posts with the same slug,
  // except static posts flagged as an editorial replacement, which win.
  const map = new Map<string, T>();
  for (const p of staticPosts) map.set(p.slug, p);
  for (const p of dbPosts) {
    const existing = map.get(p.slug) as (T & { editorialReplacement?: boolean }) | undefined;
    if (!existing?.editorialReplacement) map.set(p.slug, p);
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}
