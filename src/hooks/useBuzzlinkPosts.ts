import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { BlogPost } from "@/data/blogPosts";

export interface BuzzlinkPost extends BlogPost {
  source?: "buzzlink";
}

let cache: BuzzlinkPost[] | null = null;
let inflight: Promise<BuzzlinkPost[]> | null = null;

const fetchPosts = async (): Promise<BuzzlinkPost[]> => {
  if (cache) return cache;
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const { data, error } = await supabase.functions.invoke(
        "fetch-buzzlink-blog",
        { method: "GET" },
      );
      if (error) throw error;
      const posts: BuzzlinkPost[] = (data?.posts || []).map((p: any) => ({
        ...p,
        tags: p.tags || [],
        source: "buzzlink" as const,
      }));
      cache = posts;
      return posts;
    } catch (err) {
      console.warn("Buzzlink blog fetch failed", err);
      cache = [];
      return [];
    } finally {
      inflight = null;
    }
  })();
  return inflight;
};

export const useBuzzlinkPosts = () => {
  const [posts, setPosts] = useState<BuzzlinkPost[]>(cache || []);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let cancelled = false;
    fetchPosts().then((p) => {
      if (!cancelled) {
        setPosts(p);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { posts, loading };
};

/**
 * Merge Buzzlink posts with the static list, de-duplicating by slug
 * (static posts win on conflict to preserve curated SEO content).
 */
export const mergeWithStatic = (
  staticPosts: BlogPost[],
  remote: BuzzlinkPost[],
): BlogPost[] => {
  const slugs = new Set(staticPosts.map((p) => p.slug));
  const extra = remote.filter((p) => !slugs.has(p.slug));
  return [...staticPosts, ...extra].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
};
