import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, Variants } from "framer-motion";
import LazyImage from "@/components/LazyImage";
import { productCategories } from "@/data/products";

// Sub-product images mapping
import rollerBlindsImg from "@/assets/products/roller-blinds.jpg";
import venetianBlindsImg from "@/assets/products/venetian-blinds.jpg";
import romanBlindsImg from "@/assets/products/roman-blinds.jpg";
import sheerCurtainsImg from "@/assets/products/sheer-curtains.jpg";
import plantationShuttersImg from "@/assets/products/plantation-shutters.jpg";
import foldingArmAwningImg from "@/assets/products/folding-arm-awning.jpg";
import blindsImage from "@/assets/blinds-living.jpg";
import curtainsImage from "@/assets/curtains-dining.jpg";
import shuttersImage from "@/assets/shutters-bedroom.jpg";
import awningsImage from "@/assets/awnings-outdoor.jpg";

const categoryFallbacks: Record<string, string> = {
  blinds: blindsImage,
  curtains: curtainsImage,
  shutters: shuttersImage,
  awnings: awningsImage,
};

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

const gridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const ProductsOverview = () => {
  const [activeSlug, setActiveSlug] = useState(productCategories[0].slug);
  const activeCategory = productCategories.find((c) => c.slug === activeSlug)!;

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="flex items-start gap-6 mb-10 md:mb-14"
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

        {/* Compact card with tabs + grid */}
        <motion.div
          className="border border-border rounded-sm bg-card overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Tab bar */}
          <div className="flex border-b border-border overflow-x-auto">
            {productCategories.map((cat) => {
              const isActive = activeSlug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setActiveSlug(cat.slug)}
                  className={`relative flex-1 min-w-[100px] px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-sans font-medium tracking-wide transition-colors duration-300 whitespace-nowrap ${
                    isActive
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.name}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                      layoutId="tabIndicator"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Sub-products grid */}
          <div className="p-4 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlug}
                variants={gridVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4"
              >
                {activeCategory.subProducts.map((sub) => {
                  const img =
                    subProductImages[sub.slug] ||
                    categoryFallbacks[activeSlug] ||
                    activeCategory.image;
                  return (
                    <motion.div key={sub.slug} variants={cardVariants}>
                      <Link
                        to={`/products/${activeSlug}/${sub.slug}`}
                        className="group relative block w-full overflow-hidden rounded-sm aspect-[3/4]"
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
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <h4 className="font-serif text-xs md:text-sm text-white leading-snug">
                            {sub.name}
                          </h4>
                          <span className="text-white/60 text-[10px] md:text-xs font-sans mt-0.5 inline-block group-hover:text-accent transition-colors duration-300">
                            Learn more →
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsOverview;
