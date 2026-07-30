import { Navigate } from "@/lib/router-compat";

/**
 * Generic redirect component for legacy product/category URLs (old WordPress paths).
 * Behaves like a 301 in client navigation by using `replace` so the old URL
 * is removed from history and the new URL becomes canonical.
 */
const LegacyRedirect = ({ to }: { to: string }) => <Navigate to={to} replace />;

export default LegacyRedirect;
