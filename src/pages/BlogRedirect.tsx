import { Navigate, useLocation, useParams } from "@/lib/router-compat";

/**
 * Redirects old root-level blog URLs (e.g. /combining-roller-blinds-with-sheer-curtains-for-a-stylish-home)
 * to the new /blog/:slug format to preserve SEO from the original WordPress site.
 *
 * These legacy routes are registered as static paths (no :slug param), so we
 * derive the slug from the current pathname. We still fall back to the route
 * param if one is present for any wildcard-style usage.
 */
const BlogRedirect = () => {
  const { slug: paramSlug } = useParams();
  const { pathname } = useLocation();
  // Strip the leading slash to get the slug from the static path.
  const slug = paramSlug || pathname.replace(/^\/+/, "").replace(/\/+$/, "");

  if (!slug) return <Navigate to="/blog" replace />;
  return <Navigate to={`/blog/${slug}`} replace />;
};

export default BlogRedirect;
