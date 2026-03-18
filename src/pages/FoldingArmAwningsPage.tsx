import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Truck, Sun, Ruler, Lightbulb, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";

// Images
import heroRetractable from "@/assets/folding-arm-awnings/hero-retractable.jpg";
import customisableAwning from "@/assets/folding-arm-awnings/customisable-awning.jpg";
import cassetteModels from "@/assets/folding-arm-awnings/cassette-models.jpg";
import affordableLuxury from "@/assets/folding-arm-awnings/affordable-luxury.jpg";
import showroomDisplay from "@/assets/folding-arm-awnings/showroom-display.webp";
import showroomRear from "@/assets/folding-arm-awnings/showroom-rear.webp";
import foldingArmExisting from "@/assets/awnings/folding-arm-awnings.jpg";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";

// Premium animated section component with parallax
const AnimatedSection = ({
  children,
  className = "",
  imageUrl,
  imagePosition = "right",
  overlayText = false,
  caption,
}: {
  children: React.ReactNode;
  className?: string;
  imageUrl?: string;
  imagePosition?: "left" | "right";
  overlayText?: boolean;
  caption?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  if (imageUrl && overlayText) {
    return (
      <motion.section
        ref={ref}
        className={`relative overflow-hidden min-h-[70vh] flex items-center ${className}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <motion.div className="absolute inset-0" style={{ scale }}>
          <img src={imageUrl} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-transparent" />
        </motion.div>
        <div className="container relative z-10 mx-auto px-6 lg:px-8">
          {children}
        </div>
      </motion.section>
    );
  }

  if (imageUrl) {
    return (
      <motion.section
        ref={ref}
        className={`section-padding overflow-hidden ${className}`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-0 lg:px-8">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Folding Arm Awnings • Melbourne"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0 lg:pt-8">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Folding Arm Awnings • Melbourne"}</p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      ref={ref}
      className={`section-padding ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 lg:px-8">{children}</div>
    </motion.section>
  );
};

// Dual image section
const DualImageSection = ({
  children,
  image1,
  image2,
  imagePosition = "right",
  caption,
  className = "",
}: {
  children: React.ReactNode;
  image1: string;
  image2: string;
  imagePosition?: "left" | "right";
  caption?: string;
  className?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const imageBlock = (
    <div className="grid grid-cols-2 gap-4 overflow-hidden">
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y: y1 }}>
        <img src={image1} alt="" className="w-full h-full object-cover" />
      </motion.div>
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-12" style={{ y: y2 }}>
        <img src={image2} alt="" className="w-full h-full object-cover" />
        {caption && (
          <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-2 rounded-sm">
            <p className="text-xs text-muted-foreground">{caption}</p>
          </div>
        )}
      </motion.div>
    </div>
  );

  return (
    <motion.section
      ref={ref}
      className={`pt-16 md:pt-24 pb-4 overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 lg:px-8 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start overflow-hidden">
          {imagePosition === "left" && imageBlock}
          <div className="lg:pt-8">{children}</div>
          {imagePosition === "right" && imageBlock}
        </div>
      </div>
    </motion.section>
  );
};

// Trust indicator badge
const TrustBadge = ({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) => (
  <div className="flex items-center gap-2 text-primary-foreground/90">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

const FoldingArmAwningsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const faqs = [
    {
      q: "What is a folding arm awning?",
      a: "A folding arm awning is a retractable shading system that extends horizontally using articulated arms, providing adjustable shade for patios, balconies, and alfresco areas. When not in use, the arms fold back and the fabric retracts — either into an exposed valance or a fully enclosed cassette housing.",
    },
    {
      q: "What's the difference between cassette and standard folding arm awnings?",
      a: "Standard (exposed) models like the Piuma and Klip feature a visible valance and pelmet that covers the retracted fabric. Cassette models like the Kumo, Edge, Feng, and Shan fully enclose the fabric, arms, and hardware in a protective housing, offering a sleeker look and added durability against the elements.",
    },
    {
      q: "How wide can folding arm awnings span?",
      a: "Our largest folding arm awnings can span up to 14 metres wide and project up to 4 metres outward. The Feng model extends up to 7 metres (14 metres when joined), while the Edge and Shan models offer up to 10 metres wide with a 4-metre projection. Smaller models like the Piuma span up to 6 metres.",
    },
    {
      q: "Can folding arm awnings be motorised?",
      a: "Yes! All our folding arm awnings are available with motorisation. Motorised models can be operated via remote control, smartphone app, Google Home, or Alexa. We also offer rain and wind sensors that automatically retract the awning during adverse weather, protecting your investment.",
    },
    {
      q: "Do folding arm awnings come with LED lighting?",
      a: "Selected premium cassette models including the Feng and Edge feature integrated dimmable LED lighting on the arms and cassette. This transforms your outdoor entertaining area into a functional space after dark, adding an extra touch of luxury to your alfresco living.",
    },
    {
      q: "How much do folding arm awnings cost in Melbourne?",
      a: "Folding arm awning prices vary based on the model, size, and fabric selection. Economical exposed models like the Piuma start from approximately $1,500, while premium cassette models with LED lighting start from around $3,500. All are manufactured in our Clayton factory for competitive factory-direct pricing. Contact us for a free measure and quote.",
    },
    {
      q: "What fabrics are available for folding arm awnings?",
      a: "We offer hundreds of locally manufactured and imported acrylic fabrics including solid colours, textured patterns, and classic stripes. All fabrics are UV-resistant, weather-resistant, bacteria and mould-resistant, and backed by a 5-year warranty against fading and discolouration. Hardware can be powder-coated to match any colour.",
    },
  ];

  return (
    <Layout>
      {/* SEO */}
      <title>Folding Arm Awnings Melbourne | Retractable Awnings | Tiptop Blinds</title>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-end pb-20 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          <img
            src={customisableAwning}
            alt="Folding arm awning extended over an outdoor entertaining area in Melbourne"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
        </motion.div>

        <motion.div
          className="container relative z-10 mx-auto px-6 lg:px-8"
          style={{ opacity: heroOpacity }}
        >
          <div className="max-w-3xl">
            <motion.h1
              className="heading-display text-primary-foreground mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Folding Arm <em className="italic">Awnings</em>
            </motion.h1>

            <motion.p
              className="text-xl text-primary-foreground/85 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              Designer retractable blinds for patios, balconies and alfresco areas — factory-direct from Melbourne.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
            >
              <Button asChild variant="brass" size="xl">
                <Link to="/contact">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/showroom">
                  <MapPin className="w-5 h-5 mr-2" />
                  Visit Our Showroom
                </Link>
              </Button>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-6 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1 }}
            >
              <TrustBadge icon={Truck} text="Free Installation" />
              <TrustBadge icon={Clock} text="70+ Years Experience" />
              <TrustBadge icon={Shield} text="5 Year Warranty" />
              <TrustBadge icon={Award} text="Australian Made" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── BLOCK 1: DESIGNER RETRACTABLE BLINDS ── */}
      <AnimatedSection
        imageUrl={heroRetractable}
        imagePosition="left"
        caption="Striped Folding Arm Awning • Melbourne Residence"
      >
        <span className="label-uppercase block mb-4">Retractable Shading</span>
        <h2 className="heading-section text-foreground mb-6">
          Explore Our Range of Designer Retractable <em className="italic">Blinds</em>
        </h2>
        <p className="text-body mb-6">
          Folding arm awnings are a stylish and functional retractable blind solution for outdoor spaces, offering retractable sun protection for patios, balconies and alfresco areas. Retractable blinds are popular due to their ability to extend and provide shade when needed, and fully retract when not in use, maintaining full view of the sky and sun.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds we offer two main types: exposed models such as the Piuma and the Klip — the more affordable option featuring a valance that hides the retractable arms. And cassette models including the Edge, Kumo, Shan, and our flagship Feng, featuring enclosed designs that conceal the fabric and hardware when not in use, enhancing durability and aesthetics.
        </p>
        <p className="text-body mb-6">
          All models are available in manual or motorised versions with the ability to add rain and wind sensors that automatically retract the awning during adverse weather. Available in standard colours like black, white and graphite, with the option to powder coat to match any colour. With hundreds of fabrics to choose from, Tiptop Blinds has a retractable blind to transform your outdoor space.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Up to 14m span",
            "Manual or motorised",
            "Cassette or exposed",
            "LED lighting options",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
        <Button asChild variant="premium" className="mt-8">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: FULLY CUSTOMISABLE ── */}
      <DualImageSection
        image1={foldingArmExisting}
        image2={customisableAwning}
        imagePosition="right"
        caption="Custom Folding Arm Awnings • Residential & Commercial"
      >
        <span className="label-uppercase block mb-4">Customisable</span>
        <h2 className="heading-section text-foreground mb-6">
          Fully Customisable <em className="italic">Designs</em>
        </h2>
        <p className="text-body mb-6">
          Our team is thoroughly trained and understands the orientation and architectural features of external living areas. Our folding arm fabric range includes textures and tones with varying light filtering and blockout options to maximise the choice of coverage and protection required for your individual space.
        </p>
        <p className="text-body mb-6">
          All our hardware is available in standard powder-coat colours or can be colour matched to work with your external colour palette. Our team will advise whether darker tones will complement your facade or lighter colours are required to maximise light and transparency.
        </p>
        <p className="text-body mb-6">
          All fabrics are backed with a 5-year warranty against fading and discolouration. Superior fabrics and treatments ensure they are bacteria and mould-resistant so you can enjoy hassle-free living for years. Our largest awnings can span up to 14 metres and project up to 4 metres for extra large spaces.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Custom Sizes</span>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">UV Resistant</span>
          </div>
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">LED Lighting</span>
          </div>
        </div>
      </DualImageSection>

      {/* ── BLOCK 3: CASSETTE MODELS ── */}
      <AnimatedSection
        imageUrl={cassetteModels}
        imagePosition="right"
        caption="Cassette Awnings • Kumo, Shan, Edge & Feng"
      >
        <span className="label-uppercase block mb-4">Premium Range</span>
        <h2 className="heading-section text-foreground mb-6">
          Cassette Models: Kumo, Shan, Edge & <em className="italic">Feng</em>
        </h2>
        <p className="text-body mb-6">
          At Tiptop Blinds' Clayton showroom, explore four premium motorised cassette retractable outdoor blinds, each offering unique features and unmatched quality. The <strong>Kumo</strong> combines durability and elegance with a fully enclosed design, offering up to 6 metres width and 3 metres projection with optional LED lighting.
        </p>
        <p className="text-body mb-6">
          The <strong>Feng</strong>, designed by renowned Italian designer Mario Mazzer, is our flagship model. Featuring a sleek rounded cassette and integrated dimmable LED lighting, it extends up to 7 metres wide (14 metres when joined) with a 3.7-metre projection — ideal for day-to-night use.
        </p>
        <p className="text-body mb-6">
          The <strong>Edge</strong> boasts a monolithic design with concealed components and integrated LED lighting on both arms and cassette — up to 10 metres wide with a 4-metre projection. The <strong>Shan</strong> is engineered for expansive coverage with an impressive 10-metre width and 4-metre projection, ideal for grand outdoor spaces.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Kumo — 6m × 3m",
            "Feng — 14m × 3.7m",
            "Edge — 10m × 4m",
            "Shan — 10m × 4m",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── BLOCK 4: AFFORDABLE LUXURY ── */}
      <DualImageSection
        image1={affordableLuxury}
        image2={heroRetractable}
        imagePosition="left"
        caption="Piuma & Klip • Affordable Retractable Blinds"
      >
        <span className="label-uppercase block mb-4">Affordable Range</span>
        <h2 className="heading-section text-foreground mb-6">
          Affordable Luxury: Piuma & Klip Retractable <em className="italic">Blinds</em>
        </h2>
        <p className="text-body mb-6">
          The <strong>Piuma</strong> retractable blind is a versatile and economical open arm awning featuring a sleek European design with stainless steel fixings. Offering maximum durability and outstanding performance, it comes in up to 6-metre widths with a 3-metre projection. Available in white or graphite frame colours with an optional aluminium protection hood.
        </p>
        <p className="text-body mb-6">
          The <strong>Klip</strong> retractable awning is a traditional folding arm awning engineered for durability and style, offering up to 14 metres of width with a 3.5-metre projection. Custom made in our Clayton factory, all Tiptop Blinds retractable awnings are made to suit your space.
        </p>
        <p className="text-body mb-6">
          Choose from a huge range of fabric colours, patterns and stripes and customise the valance by selecting a straight or scalloped edge with matching or contrasting piping. Whether motorised for ultimate convenience or manually operated with a crank, these awnings will shade your outdoor space and upgrade your living experience.
        </p>
      </DualImageSection>

      {/* ── BLOCK 5: SHOWROOM ── */}
      <AnimatedSection
        imageUrl={showroomDisplay}
        imagePosition="left"
        caption="Clayton Showroom • Full-Size Awning Display"
      >
        <span className="label-uppercase block mb-4">See Them in Action</span>
        <h2 className="heading-section text-foreground mb-6">
          Visit Our Clayton <em className="italic">Showroom</em>
        </h2>
        <p className="text-body mb-6">
          Visit the Tiptop Blinds showroom in Clayton to explore our range of retractable blinds, including five full-size folding arm awning models. Compare cassette awnings with their sleek protective encasements versus models with exposed hardware and sheet metal pelmets.
        </p>
        <p className="text-body mb-6">
          Ask for a tour of our factory, located behind the showroom, and see where Tiptop's retractable awnings are made. Our expert team will guide you through size, colour, and fabric choices to complement your home's facade. Operate the blinds with a remote to experience their seamless extension and adjustable angles.
        </p>
        <p className="text-body mb-6">
          At the showroom entrance, admire our flagship Feng cassette retractable blind, showcasing integrated LED lighting and a rounded architectural finish above a stylish outdoor furniture setting. At the rear, see the Edge and Kumo cassette awnings alongside the Piuma and Klip exposed models.
        </p>
        <Button variant="premium" className="mt-8" onClick={openCalendly}>
            Book a Showroom Visit
            <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection
        imageUrl={showroomHeroBanner}
        overlayText
        className="my-0"
      >
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-primary-foreground/80">Expert Advice</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Consult the Design <em className="italic">Experts</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Get a complimentary in-home consultation from our leading designers. Receive a free measure & quote with expert product advice tailored to your outdoor space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Book a Home Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/showroom">
                Visit Our Showroom
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── TESTIMONIALS ── */}
      {testimonials.length > 0 && (
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="label-uppercase block mb-4">Testimonials</span>
            <h2 className="heading-section text-foreground">
              What Our Clients <em className="italic">Say</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </AnimatedSection>
      )}

      {/* ── FAQ ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Common Questions</span>
            <h2 className="heading-section text-foreground">
              Folding Arm Awnings <em className="italic">FAQs</em>
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-base font-medium">
                  <span className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    {faq.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pl-8">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>

      {/* ── FINAL CTA ── */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section mb-6">
            Ready to Transform Your <em className="italic">Outdoor Space?</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Get a free measure and quote for folding arm awnings. Factory-direct pricing, expert installation, and a 5-year warranty on all systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <a href="tel:0395444999">
                Call (03) 9544 4999
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
      <CalendlyDialog />
    </Layout>
  );
};

export default FoldingArmAwningsPage;
