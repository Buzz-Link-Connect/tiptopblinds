import { Link } from "@/lib/router-compat";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";

const benefits = [
  "Complimentary in-home consultation",
  "Expert design advice tailored to your space",
  "Premium materials and finishes",
  "Professional installation included",
  "Comprehensive product warranties",
  "After-sales support and service",
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const statVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="label-uppercase block mb-4">The Tip Top Difference</span>
            <h2 className="heading-section text-foreground mb-6">
              Why Discerning Homeowners Choose Us
            </h2>
            <p className="text-body-lg mb-8">
              For over 70 years, we've been transforming Australian homes with 
              beautifully crafted window furnishings, including <Link to="/custom-blinds-melbourne" className="underline">custom blinds Melbourne</Link>. Our commitment to quality, 
              service, and attention to detail sets us apart.
            </p>
            
            <motion.ul 
              className="space-y-4 mb-10"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {benefits.map((benefit) => (
                <motion.li 
                  key={benefit} 
                  className="flex items-start"
                  variants={itemVariants}
                >
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </span>
                  <span className="text-foreground">{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Button asChild variant="premium" size="lg">
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { value: "70+", label: "Years Experience" },
              { value: "15,000+", label: "Happy Customers" },
              { value: "100%", label: "Custom Made" },
              { value: "5★", label: "Average Rating" },
            ].map((stat, index) => (
              <motion.div 
                key={stat.label}
                className="bg-background p-8 rounded-sm shadow-soft text-center"
                variants={statVariants}
                whileHover={{ y: -5, boxShadow: "0 10px 40px -10px rgba(0,0,0,0.15)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span className="font-serif text-5xl lg:text-6xl font-medium text-accent block mb-2">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
