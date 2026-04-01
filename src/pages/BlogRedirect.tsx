import { Navigate, useParams } from "react-router-dom";

/**
 * Redirects old root-level blog URLs (e.g. /combining-roller-blinds-with-sheer-curtains-for-a-stylish-home)
 * to the new /blog/:slug format to preserve SEO from the original WordPress site.
 */
const BlogRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={`/blog/${slug}`} replace />;
};

export default BlogRedirect;
