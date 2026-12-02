import { Link } from "@/lib/router-compat";
import { motion, Variants } from "framer-motion";
import LazyImage from "@/components/LazyImage";
import blindsImage from "@/assets/blinds-living.jpg?responsive";
import curtainsImage from "@/assets/products/curtains-new.jpg?responsive";
import shuttersImage from "@/assets/products/shutters-new.jpg?responsive";
import awningsImage from "@/assets/products/awnings-new.jpg?responsive";

import rollerBlindsImg from "@/assets/products/roller-blinds-new.jpg?responsive";
import outdoorImg from "@/assets/products/outdoor-new.jpg?responsive";
import roofSystemsImg from "@/assets/products/roof-systems-new.jpg?responsive";
import motorisationImg from "@/assets/products/motorisation-new.jpg?responsive";

const products = [
  { name: "Indoor", image: blindsImage, slug: "indoor", tagline: "Interior solutions" },
  { name: "Rollers", image: rollerBlindsImg, slug: "blinds/roller-blinds", tagline: "Sleek & versatile", ariaLabel: "Roller blinds Melbourne" },
  { name: "Outdoor", image: outdoorImg, slug: "awnings/folding-arm-awnings", tagline: "Weather protection" },
  { name: "Curtains", image: curtainsImage, slug: "curtains/sheer-curtains", tagline: "Timeless luxury" },
  { name: "Awnings", image: awningsImage, slug: "awnings", tagline: "Alfresco living" },
  { name: "Shutters", image: shuttersImage, slug: "shutters", tagline: "Enduring elegance" },
  { name: "Roof Systems", image: roofSystemsImg, slug: "outdoor/external-roof-systems", tagline: "Overhead shade" },
  { name: "Motorisation", image: motorisationImg, slug: "motorisation", tagline: "Smart control" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const ProductsOverview = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-uppercase mb-4 block">Collections</span>
          <div className="flex items-end gap-6">
            <h2 className="heading-section text-foreground">
              Shop Our <em className="text-accent not-italic">Range</em>
            </h2>
            <div className="flex-1 mb-2 hidden md:block">
              <div className="h-px bg-border w-full" />
            </div>
          </div>
        </motion.div>

        {/* Product grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Link
                to={`/products/${product.slug}`}
                {...("ariaLabel" in product && product.ariaLabel ? { "aria-label": product.ariaLabel } : {})}
                className="group relative block w-full overflow-hidden aspect-[3/4] shadow-soft hover:shadow-large transition-shadow duration-700"
              >
                {/* Image with hover zoom */}
                <motion.div
                  className="w-full h-full"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <LazyImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    placeholderClassName="w-full h-full"
                    sizes="(min-width: 768px) 25vw, 50vw"
                  />
                </motion.div>

                {/* Persistent gradient — deepens on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--charcoal))/0.75] via-[hsl(var(--charcoal))/0.15] to-transparent group-hover:from-[hsl(var(--charcoal))/0.85] transition-all duration-700" />

                {/* Text content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <span className="block text-white/40 text-[10px] md:text-xs tracking-[0.2em] uppercase mb-1 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    {product.tagline}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl lg:text-3xl text-white leading-tight transform group-hover:-translate-y-0.5 transition-transform duration-500">
                    {product.name}
                  </h3>
                  <div className="overflow-hidden h-0 group-hover:h-6 transition-all duration-500 delay-75">
                    <span className="inline-block text-white/60 text-xs tracking-wider uppercase group-hover:text-accent transition-colors duration-500">
                      Explore →
                    </span>
                  </div>
                </div>

                {/* Top-left accent line on hover */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 w-8 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-600 delay-150" />

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 delay-200" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsOverview;
