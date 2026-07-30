import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { MapPin, Home, FileText } from "lucide-react";
import showroomImage from "@/assets/showroom-hero.jpg?responsive";
import { useCalendly } from "@/components/CalendlyPopup";
import { useSubmitPlans } from "@/components/SubmitPlansModal";

const consultOptions = [
  {
    icon: MapPin,
    title: "Visit Our Showroom",
    description:
      "Experience our full range in person. Explore the latest trends, touch premium fabrics, and get expert advice in our designer showroom in Clayton.",
    cta: "Book a Showroom Visit",
    link: "/showroom",
    isCalendly: true,
  },
  {
    icon: Home,
    title: "We Come to You",
    description:
      "Our designers visit your home with fabric samples and provide a complimentary measure & quote — tailored advice in the comfort of your own space.",
    cta: "Request a Home Visit",
    link: "/contact",
    isCalendly: false,
  },
  {
    icon: FileText,
    title: "Quote from Plans",
    description:
      "Building or renovating? Send us your plans and our team will prepare a detailed quote for all your window furnishing needs.",
    cta: "Submit Your Plans",
    link: "/contact#plans-upload",
    isCalendly: false,
    isPlansUpload: true,
  },
];

const ShowroomSection = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const { openPlans, SubmitPlansDialog } = useSubmitPlans();

  return (
    <section className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-uppercase mb-4 block">Get Started</span>
          <h2 className="heading-section text-foreground">
            Consult the Design{" "}
            <em className="text-accent not-italic">Experts</em>
          </h2>
        </motion.div>

        {/* Hero image with zoom animation */}
        <motion.div
          className="relative w-full aspect-[16/7] md:aspect-[16/6] overflow-hidden mb-12 md:mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.picture
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="block w-full h-full"
          >
            {Object.entries(showroomImage.sources).map(([type, srcSet]) => (
              <source key={type} type={`image/${type}`} sizes="100vw" srcSet={srcSet} />
            ))}
            <img
              src={showroomImage.img.src}
              width={showroomImage.img.w}
              height={showroomImage.img.h}
              alt="Tip Top Blinds designer showroom in Clayton"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </motion.picture>
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--charcoal))/0.3] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
            <span className="text-white/70 text-xs md:text-sm tracking-wider uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
              Our Designer Showroom — Clayton, VIC
            </span>
          </div>
        </motion.div>

        {/* Three consultation options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {consultOptions.map((option, index) => (
            <motion.div
              key={option.title}
              className="group text-center md:text-left"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 mb-5 border border-border rounded-full group-hover:border-accent group-hover:bg-accent/5 transition-all duration-500">
                <option.icon className="w-5 h-5 text-accent" />
              </div>

              <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">
                {option.title}
              </h3>

              <div className="w-8 h-[1px] bg-accent mb-4 mx-auto md:mx-0" />

              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {option.description}
              </p>

              {option.isCalendly ? (
                <button
                  onClick={openCalendly}
                  className="inline-flex items-center text-xs tracking-[0.15em] uppercase font-medium text-foreground hover:text-accent transition-colors duration-300 group/link"
                >
                  {option.cta}
                  <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button>
              ) : option.isPlansUpload ? (
                <button
                  onClick={openPlans}
                  className="inline-flex items-center text-xs tracking-[0.15em] uppercase font-medium text-foreground hover:text-accent transition-colors duration-300 group/link"
                >
                  {option.cta}
                  <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button>
              ) : (
                <Link
                  to={option.link}
                  className="inline-flex items-center text-xs tracking-[0.15em] uppercase font-medium text-foreground hover:text-accent transition-colors duration-300 group/link"
                >
                  {option.cta}
                  <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
      <CalendlyDialog />
      <SubmitPlansDialog />
    </section>
  );
};

export default ShowroomSection;
