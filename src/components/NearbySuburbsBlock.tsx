import { Link } from "@/lib/router-compat";
import { MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { getAllSuburbs } from "@/data/serviceAreas";

interface NearbySuburbsBlockProps {
  suburb: { name: string; slug: string; postcode: string; region: string };
  /** Optional product slug (e.g. "roller-blinds"). When set, links go to /service-areas/[suburb]/[product]. Otherwise to /service-areas/[suburb]. */
  productSlug?: string;
  /** Display label for the product, e.g. "Roller Blinds", "Awnings". Falls back to "Window Furnishings". */
  productLabel?: string;
  /** Number of nearby suburbs to show. Default 8. */
  limit?: number;
  className?: string;
}

/**
 * Internal-linking SEO block surfacing nearby suburbs from the same region
 * (with overflow into other regions if needed). Improves crawl depth and
 * spreads link juice across the 800+ suburb-product pages.
 */
const NearbySuburbsBlock = ({
  suburb,
  productSlug,
  productLabel = "Window Furnishings",
  limit = 8,
  className = "",
}: NearbySuburbsBlockProps) => {
  const allSuburbs = getAllSuburbs();

  // Prioritise same-region suburbs, then fill from other regions
  const sameRegion = allSuburbs.filter(
    (s) => s.region === suburb.region && s.slug !== suburb.slug
  );
  const otherRegions = allSuburbs.filter(
    (s) => s.region !== suburb.region && s.slug !== suburb.slug
  );

  const nearby = [...sameRegion, ...otherRegions].slice(0, limit);

  // Suburb × product pages were retired — always link to the suburb hub.
  void productSlug;
  const buildHref = (slug: string) => `/service-areas/${slug}`;

  return (
    <section className={`py-16 md:py-20 bg-secondary/30 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 max-w-2xl mx-auto"
        >
          <span className="label-uppercase text-accent block mb-3">
            <MapPin className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            Also Servicing
          </span>
          <h2 className="heading-section text-foreground">
            {productLabel} Near {suburb.name}
          </h2>
          <p className="text-muted-foreground mt-3">
            We supply, measure, and install {productLabel.toLowerCase()} across {suburb.region} and surrounding Melbourne suburbs.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 md:gap-3 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {nearby.map((s) => (
            <Link
              key={s.slug}
              to={buildHref(s.slug)}
              className="group inline-flex items-center px-4 py-2 text-sm bg-background border border-border rounded-sm text-muted-foreground hover:text-accent hover:border-accent transition-colors duration-300"
              title={`${productLabel} in ${s.name} ${s.postcode}`}
            >
              {productLabel} in {s.name}
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default NearbySuburbsBlock;
