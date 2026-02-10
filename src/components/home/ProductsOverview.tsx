import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import LazyImage from "@/components/LazyImage";
import blindsImage from "@/assets/blinds-living.jpg";
import curtainsImage from "@/assets/curtains-dining.jpg";
import shuttersImage from "@/assets/shutters-bedroom.jpg";
import awningsImage from "@/assets/awnings-outdoor.jpg";

import rollerBlindsImg from "@/assets/products/roller-blinds.jpg";
import foldingArmAwningImg from "@/assets/products/folding-arm-awning.jpg";

const products = [
  { name: "Indoor", image: blindsImage, slug: "indoor", tagline: "Interior solutions" },
  { name: "Rollers", image: rollerBlindsImg, slug: "blinds/roller-blinds", tagline: "Sleek & versatile" },
  { name: "Outdoor", image: awningsImage, slug: "outdoor", tagline: "Weather protection" },
  { name: "Curtains", image: curtainsImage, slug: "curtains", tagline: "Timeless luxury" },
  { name: "Awnings", image: foldingArmAwningImg, slug: "awnings", tagline: "Alfresco living" },
  { name: "Shutters", image: shuttersImage, slug: "shutters", tagline: "Enduring elegance" },
  { name: "Roof Systems", image: awningsImage, slug: "roof-systems", tagline: "Overhead shade" },
  { name: "Motorisation", image: rollerBlindsImg, slug: "motorisation", tagline: "Smart control" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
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
          {products.map((product) => (
            <motion.div key={product.name} variants={itemVariants}>
              <Link
                to={`/products/${product.slug}`}
                className="group relative block w-full overflow-hidden aspect-[3/4]"
              >
                {/* Image with hover zoom */}
                <motion.div
                  className="w-full h-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <LazyImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    placeholderClassName="w-full h-full"
                  />
                </motion.div>

                {/* Persistent gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--charcoal))/0.7] via-[hsl(var(--charcoal))/0.1] to-transparent" />

                {/* Text — always visible */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <span className="block text-white/50 text-[10px] md:text-xs tracking-[0.2em] uppercase mb-1">
                    {product.tagline}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl lg:text-3xl text-white leading-tight">
                    {product.name}
                  </h3>
                  <span className="inline-block mt-2 text-white/60 text-xs tracking-wider uppercase group-hover:text-accent transition-colors duration-500">
                    Explore →
                  </span>
                </div>

                {/* Top-left accent line on hover */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 w-6 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsOverview;
