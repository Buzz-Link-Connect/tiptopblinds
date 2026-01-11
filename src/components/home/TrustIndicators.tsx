import { Award, Ruler, Shield, Sparkles } from "lucide-react";
import { motion, Variants } from "framer-motion";

const features = [
  {
    icon: Ruler,
    title: "Free Measure & Quote",
    description: "Expert consultants visit your home to measure and advise on the perfect solution.",
  },
  {
    icon: Sparkles,
    title: "Custom Made",
    description: "Every product is tailored to your exact specifications and style preferences.",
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
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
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
                className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-5"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <feature.icon className="w-6 h-6 text-accent" />
              </motion.div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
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
