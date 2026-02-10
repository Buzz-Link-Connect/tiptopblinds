import { Factory, Ruler, Shield, Award, Store } from "lucide-react";
import { motion, Variants } from "framer-motion";

const features = [
  {
    icon: Ruler,
    title: "Free Measure & Quote",
    description: "Expert consultants visit your home to measure and advise on the perfect solution.",
  },
  {
    icon: Factory,
    title: "Factory Direct Prices",
    description: "We manufacture blinds, curtains and awnings in our Clayton factory — no middleman, just great value.",
  },
  {
    icon: Store,
    title: "Designer Showroom",
    description: "Visit our showroom to see our full range of curtains, blinds and awnings on display before you buy.",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "Premium materials and craftsmanship backed by comprehensive warranties.",
  },
  {
    icon: Award,
    title: "70+ Years Experience",
    description: "Trusted by thousands of Australian homeowners for over seven decades.",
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
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const TrustIndicators = () => {
  return (
    <section className="py-10 md:py-24 bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Mobile: horizontal scroll row */}
        <div className="md:hidden overflow-x-auto -mx-6 px-6 scrollbar-hide">
          <motion.div 
            className="flex gap-6 w-max"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                className="text-center flex-shrink-0 w-[120px]"
                variants={itemVariants}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-3">
                  <feature.icon className="w-7 h-7 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-sm font-medium text-foreground leading-tight">
                  {feature.title}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Desktop: grid */}
        <motion.div 
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className="text-center"
              variants={itemVariants}
            >
              <motion.div 
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-6"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <feature.icon className="w-9 h-9 text-accent" strokeWidth={1.5} />
              </motion.div>
              <h3 className="font-serif text-2xl font-medium text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[240px] mx-auto">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustIndicators;
