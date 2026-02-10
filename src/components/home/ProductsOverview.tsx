import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import LazyImage from "@/components/LazyImage";
import blindsImage from "@/assets/blinds-living.jpg";
import curtainsImage from "@/assets/curtains-dining.jpg";
import shuttersImage from "@/assets/shutters-bedroom.jpg";
import awningsImage from "@/assets/awnings-outdoor.jpg";

const products = [
  {
    name: "Curtains",
    image: curtainsImage,
    slug: "curtains",
    tall: true,
  },
  {
    name: "Blinds",
    image: blindsImage,
    slug: "blinds",
    tall: false,
  },
  {
    name: "Shutters",
    image: shuttersImage,
    slug: "shutters",
    tall: false,
  },
  {
    name: "Awnings",
    image: awningsImage,
    slug: "awnings",
    tall: true,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const ProductsOverview = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Editorial heading with line */}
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

        {/* Asymmetric masonry grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[200px] lg:auto-rows-[280px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              variants={itemVariants}
              className={product.tall ? "row-span-2" : "row-span-1"}
            >
              <Link
                to={`/products/${product.slug}`}
                className="group relative block w-full h-full overflow-hidden"
              >
                <motion.div
                  className="w-full h-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                >
                  <LazyImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    placeholderClassName="w-full h-full"
                  />
                </motion.div>
                {/* Subtle bottom gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="font-serif text-lg md:text-2xl text-white">
                    {product.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsOverview;
