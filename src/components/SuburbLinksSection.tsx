import { Link } from "@/lib/router-compat";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { getRestoredSuburbProduct } from "@/data/restoredSuburbProducts";

interface SuburbLink {
  name: string;
  slug: string;
}

const suburbs: SuburbLink[] = [
  { name: "Clayton", slug: "clayton" },
  { name: "Clayton South", slug: "clayton-south" },
  { name: "Oakleigh", slug: "oakleigh" },
  { name: "Oakleigh South", slug: "oakleigh-south" },
  { name: "Huntingdale", slug: "huntingdale" },
  { name: "Springvale", slug: "springvale" },
  { name: "Mulgrave", slug: "mulgrave" },
  { name: "Notting Hill", slug: "notting-hill" },
  { name: "Glen Waverley", slug: "glen-waverley" },
  { name: "Mount Waverley", slug: "mount-waverley" },
  { name: "Springvale South", slug: "springvale-south" },
  { name: "Wheelers Hill", slug: "wheelers-hill" },
  { name: "Syndal", slug: "syndal" },
  { name: "Chadstone", slug: "chadstone" },
  { name: "Ashwood", slug: "ashwood" },
  { name: "Burwood", slug: "burwood" },
  { name: "Burwood East", slug: "burwood-east" },
  { name: "Ashburton", slug: "ashburton" },
  { name: "Dandenong", slug: "dandenong" },
  { name: "Noble Park", slug: "noble-park" },
  { name: "Keysborough", slug: "keysborough" },
  { name: "Moorabbin", slug: "moorabbin" },
  { name: "Bentleigh", slug: "bentleigh" },
  { name: "Bentleigh East", slug: "bentleigh-east" },
  { name: "Ormond", slug: "ormond" },
  { name: "McKinnon", slug: "mckinnon" },
];

interface SuburbLinksSectionProps {
  productSlug: string;
  productName: string;
}

const SuburbLinksSection = ({ productSlug, productName }: SuburbLinksSectionProps) => {
  return (
    <section className="py-16 md:py-20 bg-secondary/50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="label-uppercase text-accent block mb-3">
            <MapPin className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            Service Areas
          </span>
          <h2 className="heading-section text-foreground">
            {productName} Near You
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            We supply, measure, and install premium {productName.toLowerCase()} across Melbourne's south-east suburbs. Find your local area below.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 md:gap-3 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {suburbs.map((suburb) => (
            <Link
              key={suburb.slug}
              to={getRestoredSuburbProduct(suburb.slug, productSlug) ? `/service-areas/${suburb.slug}/${productSlug}` : `/service-areas/${suburb.slug}`}
              className="px-4 py-2 text-sm bg-background border border-border rounded-sm text-muted-foreground hover:text-accent hover:border-accent transition-colors duration-300"
            >
              {suburb.name}
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SuburbLinksSection;
