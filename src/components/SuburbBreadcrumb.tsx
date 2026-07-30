import { Link } from "@/lib/router-compat";
import { ChevronRight, Home } from "lucide-react";

interface SuburbBreadcrumbProps {
  suburbName: string;
  suburbSlug: string;
  productName?: string;
  className?: string;
}

/**
 * Visible breadcrumb navigation for suburb & suburb-product pages.
 * Pairs with the BreadcrumbList JSON-LD schema for SEO + UX consistency.
 *
 * Trail: Home → Service Areas → {Suburb} → {Product?}
 */
const SuburbBreadcrumb = ({
  suburbName,
  suburbSlug,
  productName,
  className = "",
}: SuburbBreadcrumbProps) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`bg-secondary/40 border-b border-border/40 ${className}`}
    >
      <div className="container mx-auto px-6 lg:px-8 py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
          <li>
            <Link
              to="/"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="sr-only sm:not-sr-only">Home</span>
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link
              to="/service-areas"
              className="hover:text-foreground transition-colors"
            >
              Service Areas
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            {productName ? (
              <Link
                to={`/service-areas/${suburbSlug}`}
                className="hover:text-foreground transition-colors"
              >
                {suburbName}
              </Link>
            ) : (
              <span
                className="text-foreground font-medium"
                aria-current="page"
              >
                {suburbName}
              </span>
            )}
          </li>
          {productName && (
            <>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <span
                  className="text-foreground font-medium"
                  aria-current="page"
                >
                  {productName}
                </span>
              </li>
            </>
          )}
        </ol>
      </div>
    </nav>
  );
};

export default SuburbBreadcrumb;
