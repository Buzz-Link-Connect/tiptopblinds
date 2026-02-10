import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, Variants } from "framer-motion";
import LazyImage from "@/components/LazyImage";
import { productCategories } from "@/data/products";

// Sub-product images mapping (only those we have dedicated images for)
import rollerBlindsImg from "@/assets/products/roller-blinds.jpg";
import venetianBlindsImg from "@/assets/products/venetian-blinds.jpg";
import romanBlindsImg from "@/assets/products/roman-blinds.jpg";
import sheerCurtainsImg from "@/assets/products/sheer-curtains.jpg";
import plantationShuttersImg from "@/assets/products/plantation-shutters.jpg";
import foldingArmAwningImg from "@/assets/products/folding-arm-awning.jpg";

const subProductImages: Record<string, string> = {
  "roller-blinds": rollerBlindsImg,
  "venetian-blinds": venetianBlindsImg,
  "roman-blinds": romanBlindsImg,
  "sheer-curtains": sheerCurtainsImg,
  "basswood-shutters": plantationShuttersImg,
  "pvc-shutters": plantationShuttersImg,
  "aluminium-shutters": plantationShuttersImg,
  "bifold-shutters": plantationShuttersImg,
  "sliding-shutters": plantationShuttersImg,
  "specialty-shape-shutters": plantationShuttersImg,
  "folding-arm-awnings": foldingArmAwningImg,
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const ProductsOverview = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const activeData = productCategories.find((c) => c.slug === activeCategory);

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Editorial heading */}
        <motion.div
          className="flex items-start gap-6 mb-14 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex-shrink-0">
            <span className="block font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
              Shop Our
            </span>
            <span className="block font-serif text-3xl md:text-4xl lg:text-5xl text-accent italic leading-tight">
              Range
            </span>
          </div>
          <div className="flex-1 mt-5 md:mt-7">
            <div className="h-px bg-border w-full" />
          </div>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {productCategories.map((category) => {
            const isActive = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                onClick={() =>
                  setActiveCategory(isActive ? null : category.slug)
                }
                className="group relative block w-full overflow-hidden aspect-[3/4] focus:outline-none"
              >
                <motion.div
                  className="w-full h-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                >
                  <LazyImage
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                    placeholderClassName="w-full h-full"
                  />
                </motion.div>
                {/* Overlay */}
                <div
                  className={`absolute inset-0 transition-all duration-500 ${
                    isActive
                      ? "bg-primary/70"
                      : "bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100"
                  }`}
                />
                {/* Label */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-4 md:p-5 transition-all duration-500 ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <h3 className="font-serif text-lg md:text-2xl text-white">
                    {category.name}
                  </h3>
                  {isActive && (
                    <p className="text-white/80 text-xs mt-1 font-sans">
                      Tap to close
                    </p>
                  )}
                </div>
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-accent"
                    layoutId="activeTab"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Sub-products grid */}
        <AnimatePresence mode="wait">
          {activeData && (
            <motion.div
              key={activeData.slug}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mt-6"
            >
              <motion.p
                className="text-muted-foreground text-sm md:text-base mb-6 max-w-2xl"
                variants={itemVariants}
              >
                {activeData.tagline}
              </motion.p>
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
                variants={containerVariants}
              >
                {activeData.subProducts.map((sub) => {
                  const img =
                    subProductImages[sub.slug] || activeData.image;
                  return (
                    <motion.div key={sub.slug} variants={itemVariants}>
                      <Link
                        to={`/products/${activeData.slug}/${sub.slug}`}
                        className="group relative block w-full overflow-hidden rounded-sm aspect-[4/3]"
                      >
                        <motion.div
                          className="w-full h-full"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.5 }}
                        >
                          <LazyImage
                            src={img}
                            alt={sub.name}
                            className="w-full h-full object-cover"
                            placeholderClassName="w-full h-full"
                          />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                          <h4 className="font-serif text-sm md:text-base text-white leading-snug">
                            {sub.name}
                          </h4>
                          <span className="text-white/70 text-xs font-sans mt-1 inline-block group-hover:text-accent transition-colors duration-300">
                            Learn more →
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProductsOverview;
