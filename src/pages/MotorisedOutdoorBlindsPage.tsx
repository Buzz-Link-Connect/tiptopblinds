import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Truck, Smartphone, Zap, Timer, Wind, Sun, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import { MotorisedBlindsOfferPopup } from "@/components/LazyPopups";

// Images
import heroOutdoor from "@/assets/motorised-outdoor/hero-outdoor.jpg";
import qualityOutdoor from "@/assets/motorised-outdoor/quality-outdoor.jpg";
import windowCoversOutdoor from "@/assets/motorised-outdoor/window-covers-outdoor.jpg";
import externalMotorised from "@/assets/motorised-outdoor/external-motorised.jpg";
import outdoorWindowCovers from "@/assets/motorised-outdoor/outdoor-window-covers.jpg";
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
          <img loading="lazy" decoding="async" src={imageUrl} alt="" className="w-full h-full object-cover" />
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
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Motorised outdoor blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Motorised Outdoor Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0 lg:pt-8">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Motorised outdoor blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Motorised Outdoor Blinds • Melbourne Project"}</p>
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
        <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Motorised outdoor blinds")} className="w-full h-full object-cover" />
      </motion.div>
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-12" style={{ y: y2 }}>
        <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Motorised outdoor blinds")} className="w-full h-full object-cover" />
        {caption && (
          <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm">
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

const motorisedOutdoorJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Outdoor", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Motorised Outdoor Blinds", "item": "https://tiptopblinds.com.au/products/motorisation/motorised-outdoor-blinds" }] }, { "@type": "Product", "name": "Motorised Outdoor Blinds Melbourne", "description": "Motorised outdoor blinds with weather sensors and smart home integration. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tiptop Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "800", "highPrice": "4000" }, "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" } }] };

const MotorisedOutdoorBlindsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    
    return () => {  };
  }, []);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const faqs = [
    {
      q: "What types of outdoor blinds can be motorised?",
      a: "All of our external blind systems can be motorised, including zip screens, folding arm awnings, straight drop awnings, café blinds, and retractable roof systems. Motorisation is included by default on many of our larger outdoor products for ease of use.",
    },
    {
      q: "How much do motorised outdoor blinds cost?",
      a: "Motorised outdoor blinds start from approximately $800 per panel, depending on the size, fabric, and system type. Zip screens and folding arm awnings with motorisation are competitively priced when supplied factory-direct. Contact us for a free measure and quote tailored to your space.",
    },
    {
      q: "Are motorised outdoor blinds weather-resistant?",
      a: "Yes. Our motorised outdoor blinds are specifically engineered for Australian conditions. They feature UV-resistant fabrics, powder-coated aluminium components, and weather-sealed motors designed to withstand sun, rain, and wind. Wind sensors can automatically retract awnings in high winds to prevent damage.",
    },
    {
      q: "Can I control motorised outdoor blinds with my phone?",
      a: "Absolutely. Our Somfy and Alpha motor systems integrate with smartphone apps, Google Home, and Alexa. You can control your outdoor blinds from anywhere, set schedules, and use voice commands for hands-free operation.",
    },
    {
      q: "Do motorised outdoor blinds have wind and sun sensors?",
      a: "Yes. We offer intelligent sun and wind sensors that automatically adjust your outdoor blinds based on weather conditions. Sun sensors extend your blinds when UV levels are high, while wind sensors retract awnings in strong gusts to protect your investment.",
    },
    {
      q: "How are motorised outdoor blinds powered?",
      a: "Most outdoor motorised blinds are hardwired to your home's electrical system for reliable, maintenance-free operation. We coordinate with experienced electricians during installation. Solar-powered options are also available for certain products where wiring is impractical.",
    },
    {
      q: "Can motorised outdoor blinds be installed on existing structures?",
      a: "Yes. Our motorised outdoor blinds can be retrofitted to existing pergolas, patios, verandahs, and balconies. Our installation team will assess your structure and recommend the best mounting and motorisation solution for your space.",
    },
  ];


  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Motorised outdoor blinds for Melbourne patios & alfresco areas. Wind & sun sensors. Custom made. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Motorised Outdoor Blinds Melbourne | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Motorised outdoor blinds for Melbourne patios & alfresco areas. Wind & sun sensors. Custom made. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/motorisation/motorised-outdoor-blinds");
    return () => {
    };
  }, []);

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(motorisedOutdoorJsonLd) }} />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={heroOutdoor} alt="Motorised outdoor blinds on a Melbourne balcony with city views" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Motorised Outdoor Blinds
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BLOCK 1: OUTDOOR LIVING SOLUTIONS ── */}
      <AnimatedSection
        imageUrl={qualityOutdoor}
        imagePosition="left"
        caption="Motorised Zip Screens • Melbourne Alfresco"
      >
        <span className="label-uppercase block mb-4">Outdoor Living</span>
        <h2 className="heading-section text-foreground mb-6">
          Motorised Outdoor Living <em className="italic">Solutions</em>
        </h2>
        <p className="text-body mb-6">
          Motorisation is an essential luxury for external blind systems, as many external blinds are large-scale or installed in hard-to-reach places. At Tiptop Blinds, many of our external blinds are motorised by default, including zip screens, folding arm awnings, retractable roof systems, and more.
        </p>
        <p className="text-body mb-6">
          This means no more challenging outdoor set-up — simply sit back and enjoy as your luxurious outdoor living space comes to life before your eyes. Whether it's a sprawling alfresco entertaining area or a compact balcony, our motorised solutions transform the way you use your outdoor spaces throughout every season.
        </p>
        <p className="text-body mb-6">
          Our factory-direct approach means you receive premium motorised outdoor blinds at competitive prices, with expert installation and a 5-year warranty on all motors and components. We manufacture and install everything ourselves, ensuring quality control from start to finish.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Zip screens & awnings",
            "Wind & sun sensors",
            "Smartphone control",
            "Weather-resistant",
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

      {/* ── BLOCK 2: TOTAL CONTROL ── */}
      <DualImageSection
        image1={externalMotorised}
        image2={outdoorWindowCovers}
        imagePosition="right"
        caption="Motorised Outdoor Blinds • Alfresco Living"
      >
        <span className="label-uppercase block mb-4">Total Control</span>
        <h2 className="heading-section text-foreground mb-6">
          Our Motorisation System Allows for <em className="italic">Total Control</em>
        </h2>
        <p className="text-body mb-6">
          Our innovative motorisation system allows for total control over your external blinds, ensuring you enjoy year-round comfort and thermal insulation inside your home, along with the ultimate shading and protection for your external living spaces. In Melbourne, you can now plan and enjoy alfresco living with a press of a button year round.
        </p>
        <p className="text-body mb-6">
          Extend a folding arm awning under the afternoon's hot sun, then lower your zip screens for wind protection and sun screening as the sun goes down. Our fully automated window awnings protect west-facing windows when the summer sun hits, and easily retract for the cooler days when the sun's warming properties are required.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">App Control</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Wind Sensors</span>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Sun Sensors</span>
          </div>
        </div>
      </DualImageSection>

      {/* ── BLOCK 3: SUN PROTECTION ── */}
      <AnimatedSection
        imageUrl={windowCoversOutdoor}
        imagePosition="right"
        caption="Folding Arm Awning • Motorised Sun Protection"
      >
        <span className="label-uppercase block mb-4">Sun Protection</span>
        <h2 className="heading-section text-foreground mb-6">
          Enjoy Outdoor Living with <em className="italic">Motorised Sun Protection</em>
        </h2>
        <p className="text-body mb-6">
          At Tiptop, we ensure that all our external shading and window systems are responsive and easy to use. Our team of experts understand the unpredictable Melbourne climate and are trained to advise you on the optimum motorised shading system for year-round comfort inside and out.
        </p>
        <p className="text-body mb-6">
          External blinds have never been more convenient, and more luxurious, with motorisation by Tiptop Blinds. From zip screens that create fully enclosed outdoor rooms, to folding arm awnings that extend over expansive entertaining areas, every system is engineered for effortless operation and lasting durability.
        </p>
        <p className="text-body mb-6">
          We use the latest Somfy and Alpha motors, which integrate seamlessly with your smart home ecosystem. Control your outdoor blinds through Alexa, Google Home, or from your smartphone — even when you're away from home. Light sensors and timers enable fully automated operation for the ultimate set-and-forget convenience.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Somfy & Alpha motors",
            "Google Home & Alexa",
            "Automated timers",
            "UV-resistant fabrics",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection
        imageUrl={showroomHeroBanner}
        overlayText
        className="my-0"
      >
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-primary-foreground/80">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Experience Motorised Outdoor Blinds at Our <em className="italic">Showroom</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Visit our state-of-the-art showroom in Clayton to see our full range of motorised outdoor blinds in action. Our expert consultants will guide you through the options and help you find the perfect solution for your outdoor space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="brass" size="xl" onClick={openCalendly}>
                Book a Showroom Visit
                <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">
                Request a Home Consultation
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
              Motorised Outdoor Blinds <em className="italic">FAQs</em>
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
            Ready to Automate Your <em className="italic">Outdoor Space?</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Get a free measure and quote for motorised outdoor blinds. Factory-direct pricing, expert installation, and a 5-year warranty on all motors.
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
      <script suppressHydrationWarning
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
      <MotorisedBlindsOfferPopup triggerDelay={3000} />
    </Layout>
  );
};

export default MotorisedOutdoorBlindsPage;
