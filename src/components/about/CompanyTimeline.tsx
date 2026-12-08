import { motion } from "framer-motion";
import { Building, Users, Award, Truck, Home, Sparkles } from "lucide-react";

const milestones = [
  {
    year: "1956",
    title: "Humble Beginnings",
    description: "Founded as a small family workshop in Melbourne, crafting custom blinds by hand for local homes.",
    icon: Building,
  },
  {
    year: "1968",
    title: "Expanding Horizons",
    description: "Opened our first dedicated showroom and introduced curtain tailoring to our services.",
    icon: Home,
  },
  {
    year: "1982",
    title: "Growing the Team",
    description: "Expanded to 20+ skilled craftspeople and began serving the greater Melbourne metropolitan area.",
    icon: Users,
  },
  {
    year: "1995",
    title: "Introducing Shutters",
    description: "Launched our premium plantation shutter range, quickly becoming a customer favourite.",
    icon: Sparkles,
  },
  {
    year: "2008",
    title: "Award-Winning Service",
    description: "Recognised as Melbourne's leading window furnishing specialist with industry excellence awards.",
    icon: Award,
  },
  {
    year: "2020",
    title: "Modern Innovation",
    description: "Embraced smart home technology with motorised blinds and integrated home automation solutions.",
    icon: Truck,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const CompanyTimeline = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-uppercase block mb-4">Our Journey</span>
          <h2 className="heading-section text-foreground">
            Family-Owned Since 1956
          </h2>
          <p className="text-body mt-4">
            From a small family workshop to Melbourne's most trusted window furnishing specialists.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-accent/30 md:-translate-x-px" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                variants={itemVariants}
                className={`relative flex items-start gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 pl-12 md:pl-0 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <span className="font-serif text-3xl font-medium text-accent block mb-2">
                    {milestone.year}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>

                {/* Icon circle */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-accent text-background shadow-md">
                  <milestone.icon className="w-4 h-4" />
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyTimeline;
