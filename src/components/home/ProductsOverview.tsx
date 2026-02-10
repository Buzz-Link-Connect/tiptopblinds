import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, Variants } from "framer-motion";
import LazyImage from "@/components/LazyImage";

// Available sub-product images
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

// Image lookup — falls back to category hero
const subProductImages: Record<string, string> = {
  "blinds/roller-blinds": rollerBlindsImg,
  "blinds/double-roller-blinds": rollerBlindsImg,
  "blinds/sunscreen-blinds": rollerBlindsImg,
  "blinds/blackout-roller-blinds": rollerBlindsImg,
  "blinds/blackout-cassette-roller-blinds": rollerBlindsImg,
  "blinds/venetian-blinds": venetianBlindsImg,
  "blinds/vertical-blinds": venetianBlindsImg,
  "blinds/honeycomb-blinds": blindsImage,
  "blinds/cellular-blinds": blindsImage,
  "blinds/panel-glide-blinds": blindsImage,
  "blinds/skylight-blinds": blindsImage,
  "blinds/pelmets": blindsImage,
  "blinds/motorised-roller-blinds": rollerBlindsImg,
  "blinds/sheer-roller-blinds": rollerBlindsImg,
  "blinds/cassette-roller-blinds": rollerBlindsImg,
  "blinds/external-venetians": venetianBlindsImg,
  "blinds/motorised-skylight-blinds": blindsImage,
  "curtains/roman-blinds": romanBlindsImg,
  "curtains/sheer-curtains": sheerCurtainsImg,
  "curtains/blockout-curtains": curtainsImage,
  "curtains/double-curtains": curtainsImage,
  "curtains/s-fold-curtains": curtainsImage,
  "curtains/linen-curtains": curtainsImage,
  "curtains/pinch-pleat-curtains": curtainsImage,
  "curtains/pencil-pleat-curtains": curtainsImage,
  "curtains/eyelet-curtains": curtainsImage,
  "curtains/curved-curtains": curtainsImage,
  "curtains/designer-curtains": curtainsImage,
  "curtains/theatre-curtains": curtainsImage,
  "curtains/lined-curtains": curtainsImage,
  "curtains/motorised-curtains": curtainsImage,
  "curtains/decorative-rods-and-finials": curtainsImage,
  "awnings": awningsImage,
  "awnings/folding-arm-awnings": foldingArmAwningImg,
  "awnings/outdoor-blinds": awningsImage,
  "awnings/cafe-blinds": awningsImage,
  "awnings/traditional-awnings": awningsImage,
  "awnings/pivot-arm-awnings": awningsImage,
  "awnings/wire-guided-awnings": awningsImage,
  "awnings/fixed-guides": awningsImage,
  "awnings/straight-drop-awnings": awningsImage,
  "awnings/shopfront-awnings": awningsImage,
  "awnings/dutch-hood": awningsImage,
  "awnings/wedge-awning": awningsImage,
  "awnings/motorised-awnings": awningsImage,
  "awnings/bow-awning": awningsImage,
  "awnings/french-canopy": awningsImage,
  "shutters/basswood-shutters": plantationShuttersImg,
  "shutters/pvc-shutters": plantationShuttersImg,
  "shutters/aluminium-shutters": plantationShuttersImg,
  "shutters/bifold-shutters": plantationShuttersImg,
  "shutters/sliding-shutters": plantationShuttersImg,
  "shutters/specialty-shape-shutters": plantationShuttersImg,
  "shutters/outdoor-shutters": plantationShuttersImg,
  "roof-systems/louvred-roof-system": awningsImage,
  "roof-systems/roman-retractable-pergola": awningsImage,
  "roof-systems/tera-roof-system": awningsImage,
  "roof-systems/frame-conservatory-roof": awningsImage,
  "motorisation": blindsImage,
};

// Categories matching the navigation mega-menu exactly
const shopCategories = [
  {
    name: "Indoor",
    slug: "indoor",
    subcategories: [
      { name: "Roller Blinds", slug: "blinds/roller-blinds" },
      { name: "Double Roller Blinds", slug: "blinds/double-roller-blinds" },
      { name: "Sunscreen Blinds", slug: "blinds/sunscreen-blinds" },
      { name: "Blackout Roller Blinds", slug: "blinds/blackout-roller-blinds" },
      { name: "Blackout Cassette Roller Blinds", slug: "blinds/blackout-cassette-roller-blinds" },
      { name: "Roman Blinds", slug: "curtains/roman-blinds" },
      { name: "Venetian Blinds", slug: "blinds/venetian-blinds" },
      { name: "Vertical Blinds", slug: "blinds/vertical-blinds" },
      { name: "Honeycomb / Cellular Blinds", slug: "blinds/honeycomb-blinds" },
      { name: "Panel Glide Blinds", slug: "blinds/panel-glide-blinds" },
      { name: "Skylight Blinds", slug: "blinds/skylight-blinds" },
      { name: "Pelmets", slug: "blinds/pelmets" },
      { name: "Motorised Roller Blinds", slug: "blinds/motorised-roller-blinds" },
    ],
  },
  {
    name: "Rollers",
    slug: "rollers",
    subcategories: [
      { name: "Blackout Roller Blinds", slug: "blinds/blackout-roller-blinds" },
      { name: "Sheer Roller Blinds", slug: "blinds/sheer-roller-blinds" },
      { name: "Double Roller Blinds", slug: "blinds/double-roller-blinds" },
      { name: "Cassette Roller Blinds", slug: "blinds/cassette-roller-blinds" },
    ],
  },
  {
    name: "Outdoor",
    slug: "outdoor",
    subcategories: [
      { name: "Awnings", slug: "awnings" },
      { name: "Zipscreen Blinds", slug: "awnings/outdoor-blinds" },
      { name: "Cafe Blinds", slug: "awnings/cafe-blinds" },
      { name: "Aluminium Shutters", slug: "shutters/aluminium-shutters" },
      { name: "External Venetians", slug: "blinds/external-venetians" },
      { name: "Alfresco Blinds", slug: "awnings/outdoor-blinds" },
      { name: "Straight Drop Awnings", slug: "awnings/straight-drop-awnings" },
    ],
  },
  {
    name: "Curtains",
    slug: "curtains",
    subcategories: [
      { name: "Sheer Curtains", slug: "curtains/sheer-curtains" },
      { name: "Blockout Curtains", slug: "curtains/blockout-curtains" },
      { name: "Double Curtains", slug: "curtains/double-curtains" },
      { name: "S-Fold Curtains", slug: "curtains/s-fold-curtains" },
      { name: "Linen Curtains", slug: "curtains/linen-curtains" },
      { name: "Pinch Pleat Curtains", slug: "curtains/pinch-pleat-curtains" },
      { name: "Pencil Pleat Curtains", slug: "curtains/pencil-pleat-curtains" },
      { name: "Eyelet Curtains", slug: "curtains/eyelet-curtains" },
      { name: "Curved Curtains", slug: "curtains/curved-curtains" },
      { name: "Designer Curtains & Drapes", slug: "curtains/designer-curtains" },
      { name: "Theatre Curtains", slug: "curtains/theatre-curtains" },
      { name: "Lined Curtains", slug: "curtains/lined-curtains" },
      { name: "Motorised Curtains", slug: "curtains/motorised-curtains" },
      { name: "Decorative Rods & Finials", slug: "curtains/decorative-rods-and-finials" },
    ],
  },
  {
    name: "Awnings",
    slug: "awnings",
    subcategories: [
      { name: "Folding Arm Awnings", slug: "awnings/folding-arm-awnings" },
      { name: "Zipscreen Blinds", slug: "awnings/outdoor-blinds" },
      { name: "Traditional Auto Awnings", slug: "awnings/traditional-awnings" },
      { name: "Pivot Arm Awnings", slug: "awnings/pivot-arm-awnings" },
      { name: "Wire Guided Awnings", slug: "awnings/wire-guided-awnings" },
      { name: "Fixed Guides", slug: "awnings/fixed-guides" },
      { name: "Straight Drop Awnings", slug: "awnings/straight-drop-awnings" },
      { name: "Shopfront Awnings", slug: "awnings/shopfront-awnings" },
      { name: "Dutch Hood", slug: "awnings/dutch-hood" },
      { name: "Wedge Awning", slug: "awnings/wedge-awning" },
      { name: "Motorised Awnings", slug: "awnings/motorised-awnings" },
      { name: "Bow Awning", slug: "awnings/bow-awning" },
      { name: "French Canopy", slug: "awnings/french-canopy" },
    ],
  },
  {
    name: "Shutters",
    slug: "shutters",
    subcategories: [
      { name: "Timber Plantation Shutters", slug: "shutters/basswood-shutters" },
      { name: "PVC Plantation Shutters", slug: "shutters/pvc-shutters" },
      { name: "Aluminium Shutters", slug: "shutters/aluminium-shutters" },
      { name: "Bi-fold Shutters", slug: "shutters/bifold-shutters" },
      { name: "Sliding Shutters", slug: "shutters/sliding-shutters" },
      { name: "Specialty Shape Shutters", slug: "shutters/specialty-shape-shutters" },
      { name: "Outdoor Shutters", slug: "shutters/outdoor-shutters" },
    ],
  },
  {
    name: "Roof Systems",
    slug: "roof-systems",
    subcategories: [
      { name: "Louvred Roof System", slug: "roof-systems/louvred-roof-system" },
      { name: "Roman Retractable Pergola", slug: "roof-systems/roman-retractable-pergola" },
      { name: "Tera Roof System", slug: "roof-systems/tera-roof-system" },
      { name: "Folding Arm Awnings", slug: "awnings/folding-arm-awnings" },
      { name: "Frame Conservatory Roof", slug: "roof-systems/frame-conservatory-roof" },
    ],
  },
  {
    name: "Motorisation",
    slug: "motorisation",
    subcategories: [
      { name: "Motorised Blinds", slug: "blinds/motorised-roller-blinds" },
      { name: "Motorised Curtains", slug: "curtains/motorised-curtains" },
      { name: "Motorised Awnings", slug: "awnings/motorised-awnings" },
      { name: "Motorised Skylight Blinds", slug: "blinds/motorised-skylight-blinds" },
      { name: "Smart Home Integration", slug: "motorisation" },
    ],
  },
];

const gridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.05 },
  },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const ProductsOverview = () => {
  const [activeSlug, setActiveSlug] = useState(shopCategories[0].slug);
  const activeCategory = shopCategories.find((c) => c.slug === activeSlug)!;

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

        {/* Main container */}
        <motion.div
          className="overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Tab bar — dark leather background matching nav */}
          <div className="bg-[hsl(var(--charcoal))] overflow-x-auto scrollbar-hide">
            <div className="flex min-w-max">
              {shopCategories.map((cat) => {
                const isActive = activeSlug === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    onClick={() => setActiveSlug(cat.slug)}
                    className={`relative px-5 md:px-7 py-3.5 md:py-4 text-xs md:text-sm font-medium tracking-[0.15em] uppercase transition-all duration-300 whitespace-nowrap ${
                      isActive
                        ? "text-white"
                        : "text-white/50 hover:text-white/80"
                    }`}
                  >
                    {cat.name}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                        layoutId="shopTabIndicator"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-products grid */}
          <div className="bg-card border border-t-0 border-border p-5 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlug}
                variants={gridVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4"
              >
                {activeCategory.subcategories.map((sub) => {
                  const img = subProductImages[sub.slug] || blindsImage;
                  return (
                    <motion.div key={sub.slug + sub.name} variants={cardVariants}>
                      <Link
                        to={`/products/${sub.slug}`}
                        className="group relative block w-full overflow-hidden aspect-[3/4]"
                      >
                        <motion.div
                          className="w-full h-full"
                          whileHover={{ scale: 1.06 }}
                          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                        >
                          <LazyImage
                            src={img}
                            alt={sub.name}
                            className="w-full h-full object-cover"
                            placeholderClassName="w-full h-full"
                          />
                        </motion.div>
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--charcoal))/0.75] via-[hsl(var(--charcoal))/0.15] to-transparent" />
                        {/* Label */}
                        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                          <h4 className="font-serif text-xs md:text-sm text-white leading-snug tracking-wide">
                            {sub.name}
                          </h4>
                          <span className="text-white/50 text-[10px] md:text-xs tracking-wider uppercase mt-1 inline-block group-hover:text-accent transition-colors duration-300">
                            Explore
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
