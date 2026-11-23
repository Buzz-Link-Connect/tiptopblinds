import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, Shield, Sun, Ruler, Award, Thermometer, Eye, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import MelbourneSEOSection from "@/components/MelbourneSEOSection";

// Images
import heroImg from "@/assets/external-venetians/hero-external-venetians.jpg";
import lightFilteringImg from "@/assets/external-venetians/light-filtering.jpg";
import customDesignImg from "@/assets/external-venetians/custom-design.jpg";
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
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "External venetian blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                {caption && (
                  <div className="hidden lg:block absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <p className="text-white/90 text-sm font-light tracking-wide">{caption}</p>
                  </div>
                )}
              </motion.div>
            )}
            <div className="px-6 lg:px-0 flex flex-col justify-center pt-16 md:pt-24 pb-4">
              {children}
            </div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "External venetian blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                {caption && (
                  <div className="hidden lg:block absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <p className="text-white/90 text-sm font-light tracking-wide">{caption}</p>
                  </div>
                )}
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
  image1,
  image2,
  children,
  className = "",
}: {
  image1: string;
  image2: string;
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <motion.section
      ref={ref}
      className={`section-padding overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y: y1 }}>
              <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "External venetian blinds")} className="w-full h-full object-cover" />
            </motion.div>
          </div>
          <div className="lg:col-span-4">
            <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-0 lg:mt-24" style={{ y: y2 }}>
              <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "External venetian blinds")} className="w-full h-full object-cover" />
            </motion.div>
          </div>
          <div className="lg:col-span-3 flex flex-col justify-center">
            {children}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const externalVenetiansJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Outdoor", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "External Venetians", "item": "https://tiptopblinds.com.au/products/outdoor/external-venetians" }] }, { "@type": "Product", "name": "External Venetian Blinds Melbourne", "description": "External venetian blinds for superior sun control and energy efficiency. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tiptop Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "1500", "highPrice": "5000" }, "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" } }] };

const ExternalVenetiansPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const featuredTestimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "External venetian blinds for Melbourne homes. Superior light & heat control. Motorised options. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "External Venetian Blinds Melbourne | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "External venetian blinds for Melbourne homes. Superior light & heat control. Motorised options. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/outdoor/external-venetians");
    return () => {
    };
  }, []);

  useEffect(() => {
    
    return () => {  };
  }, []);

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(externalVenetiansJsonLd) }} />
      {/* SEO JSON-LD */}
      <script suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What are external venetian blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "External venetian blinds are aluminium louvre systems mounted on the outside of windows. The adjustable blades prevent the sun's rays from entering through the glass, creating a comfortable, temperature-controlled interior while adding striking architectural appeal to your façade.",
                },
              },
              {
                "@type": "Question",
                name: "How do external venetians help with energy efficiency?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "By blocking the sun's rays before they reach the glass, external venetians significantly reduce heat transfer into your home. This minimises energy consumption for cooling, reduces greenhouse emissions, and creates a more comfortable interior temperature year-round.",
                },
              },
              {
                "@type": "Question",
                name: "Can external venetians be motorised?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, external venetians can be fully motorised with Somfy or Alpha motors. Light sensors and timers enable automatic control, and you can operate them via smartphone, Alexa, or Google Home for ultimate convenience.",
                },
              },
              {
                "@type": "Question",
                name: "Can external venetians be retro-fitted to existing windows?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, external venetians can be custom designed to integrate into a new build or retro-fitted to your existing windows. Our expert team will measure and advise on the best installation approach for your home.",
                },
              },
              {
                "@type": "Question",
                name: "What blade sizes and colours are available?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We offer a contemporary range of external venetian options with custom blade sizes and colour options. The aluminium blades come in a variety of powder-coated finishes to complement your architectural style.",
                },
              },
              {
                "@type": "Question",
                name: "Do external venetians provide privacy?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, external venetians provide optimal levels of privacy without compromising natural daylight. The blades can be angled to allow soft, diffused light while preventing direct visibility into bedrooms and living spaces.",
                },
              },
            ],
          }),
        }}
      />

      {/* ── HERO ── */}
      <section className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={heroImg} alt="External venetian blinds Melbourne" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center">
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            External Venetians
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Sun Protection Meets Curb Appeal */}
      <AnimatedSection imageUrl={lightFilteringImg} imagePosition="left" caption="External venetians — Melbourne residential project">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Architectural Shading</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Sun protection meets <span className="italic font-extralight">curb appeal</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Streamlined and functional, external venetian shading systems are capable of efficiently shading large expanses of glass while simultaneously creating striking architectural façades. The externally fixed aluminium blades prevent the sun's rays from entering through the glass, creating a comfortable, temperature-controlled interior that minimises energy consumption and greenhouse emissions.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Unlike internal window treatments that manage light after it has already passed through the glass, external venetians intercept solar heat gain at the source. This fundamental difference in approach delivers dramatically superior thermal performance, keeping interiors cooler in summer and reducing reliance on air conditioning. The result is a more sustainable, energy-efficient home that performs beautifully in Melbourne's harsh summer conditions.
        </p>
        <ul className="space-y-3 mb-8">
          {["Aluminium louvre blades — durable & weather-resistant", "Blocks solar heat before it reaches the glass", "Reduces energy consumption & greenhouse emissions", "Custom blade sizes & powder-coated colour options", "Motorised operation with Somfy or Alpha motors"].map((item) => (
            <li key={item} className="flex items-start gap-3 text-muted-foreground">
              <Check className="h-4 w-4 text-primary mt-1 shrink-0" />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </AnimatedSection>

      {/* Versatile Light Filtering */}
      <AnimatedSection imageUrl={customDesignImg} imagePosition="right" caption="Adjustable blade angles for optimal light control">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Light Control</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Versatile light filtering <span className="italic font-extralight">solutions</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          With minimal adjustment, the blades can be angled to allow soft, diffused light, or the blinds can retract entirely out of sight when not in use. These versatile light filtering properties provide the optimal levels of privacy without compromising natural daylight to bedrooms and living spaces.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The precision-engineered blade mechanism allows infinite adjustability between fully open and fully closed positions. This means you can fine-tune the amount of light entering your home throughout the day, responding to changing sun angles and weather conditions. When fully retracted, the blades stack neatly into a compact headbox, leaving your windows completely unobstructed for maximum views and natural light.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          External venetians are particularly effective on north and west-facing windows where direct sun exposure is most intense. By managing solar gain externally, they maintain comfortable interior temperatures while preserving the connection to outdoor views — a balance that internal blinds simply cannot achieve with the same effectiveness.
        </p>
      </AnimatedSection>

      {/* Custom Design - Overlay */}
      <AnimatedSection
        imageUrl={heroImg}
        imagePosition="left"
        overlayText
      >
        <div className="max-w-xl py-16 md:py-24">
          <p className="text-white/60 text-sm tracking-[0.25em] uppercase mb-4 font-light">Bespoke Solutions</p>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
            Custom design your <span className="italic font-extralight">external venetians</span>
          </h2>
          <p className="text-white/80 leading-relaxed mb-6">
            At Tiptop Blinds, we offer a contemporary range of external venetian options with custom blade sizes and colour options. Custom design your external venetians to integrate into a new build, or retro-fit to your existing windows.
          </p>
          <p className="text-white/80 leading-relaxed mb-8">
            Our expert team works closely with architects, builders, and homeowners to specify the ideal blade width, angle range, and colour finish for each project. Whether you're designing a modern apartment complex or refreshing a single-storey home, we tailor every detail to complement your architectural vision.
          </p>
          <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
            <Link to="/contact">Get a Custom Quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* Features Grid */}
      <AnimatedSection className="bg-muted/30">
        <div className="text-center mb-16">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Why External Venetians</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
            Performance meets <span className="italic font-extralight">architectural style</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: Thermometer, title: "Superior Thermal Performance", desc: "Block solar heat before it reaches the glass, reducing interior temperatures and air conditioning costs significantly compared to internal treatments." },
            { icon: Eye, title: "Privacy Without Compromise", desc: "Angle blades for optimal privacy while maintaining soft, diffused natural daylight to bedrooms and living spaces throughout the day." },
            { icon: Sun, title: "UV & Glare Protection", desc: "Externally fixed aluminium blades efficiently shade large expanses of glass, preventing harmful UV rays and uncomfortable glare." },
            { icon: Shield, title: "Weather-Resistant Aluminium", desc: "Powder-coated aluminium blades are built to withstand Melbourne's harsh conditions — from summer heat to winter storms." },
            { icon: Ruler, title: "Custom Blade Sizes", desc: "Choose from a range of blade widths and colour options to perfectly complement your architectural style, whether new build or retro-fit." },
            { icon: Award, title: "Motorised & Automated", desc: "Integrate with Somfy or Alpha motors, light sensors and timers. Control via smartphone, Alexa, or Google Home." },
          ].map((feature) => (
            <div key={feature.title} className="p-8 bg-background rounded-sm border border-border/50">
              <feature.icon className="h-8 w-8 text-primary/60 mb-4" />
              <h3 className="text-lg font-medium text-primary mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Motorisation */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Smart Home Integration</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
            Effortless <span className="italic font-extralight">motorisation</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Tiptop offers the latest Somfy or Alpha motors for the ultimate in affordable home automation. Light sensors and timers enable full control of the opening, closing, and blade angle adjustment of your external venetians to enhance your busy lifestyle.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Control your external venetians through Alexa or Google Home from your smartphone or our range of easy-to-use remotes. Automated sun tracking adjusts blade angles throughout the day, maintaining optimal shading without any manual intervention — the perfect blend of technology and architectural elegance.
          </p>
          <Button asChild size="lg">
            <Link to="/products/motorisation/motorised-roller-blinds">
              Explore Motorised Solutions <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="bg-muted/30">
        <div className="text-center mb-12">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Client Experiences</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
            What our clients <span className="italic font-extralight">say</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTestimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <HelpCircle className="h-5 w-5 text-primary/60" />
              <p className="text-primary/50 text-sm tracking-[0.25em] uppercase font-light">Expert Guidance</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Frequently Asked <span className="italic font-extralight">Questions</span>
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left">What are external venetian blinds?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  External venetian blinds are aluminium louvre systems mounted on the outside of windows. The adjustable blades prevent the sun's rays from entering through the glass, creating a comfortable, temperature-controlled interior while adding striking architectural appeal to your façade. They are a popular choice for modern residential and commercial buildings across Melbourne.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">How do external venetians help with energy efficiency?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  By blocking the sun's rays before they reach the glass, external venetians significantly reduce heat transfer into your home. This minimises energy consumption for cooling, reduces greenhouse emissions, and creates a more comfortable interior temperature year-round. They are one of the most effective passive cooling solutions available.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">Can external venetians be motorised?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, external venetians can be fully motorised with Somfy or Alpha motors. Light sensors and timers enable automatic control, and you can operate them via smartphone, Alexa, or Google Home for ultimate convenience. Automated sun tracking adjusts blade angles throughout the day.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">Can external venetians be retro-fitted to existing windows?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, external venetians can be custom designed to integrate into a new build or retro-fitted to your existing windows. Our expert team will measure and advise on the best installation approach for your home, ensuring a seamless fit with your existing architecture.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">What blade sizes and colours are available?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  We offer a contemporary range of external venetian options with custom blade sizes and colour options. The aluminium blades come in a variety of powder-coated finishes to complement your architectural style, from sleek charcoal and black to softer neutral tones.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left">Do external venetians provide privacy?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, external venetians provide optimal levels of privacy without compromising natural daylight. The blades can be angled to allow soft, diffused light while preventing direct visibility into bedrooms and living spaces. When not needed, they retract entirely out of sight.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0">
          <img loading="lazy" decoding="async" src={showroomHeroBanner} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6">
            Elevate your <span className="italic font-extralight">façade</span>
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Visit our Clayton showroom to see our external venetian range, or book a complimentary consultation with our architectural shading specialists.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" onClick={openCalendly}>Visit Showroom</Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              <Link to="/contact">Book Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
      <MelbourneSEOSection
        keyword="Venetian Blinds Melbourne"
        heading="External venetian blinds — Melbourne's serious answer to summer heat and glare"
        pagePath="/products/outdoor/external-venetians"
        tldr="External venetian blinds in Melbourne cost $1,200–$3,500 per window installed, depending on size, motorisation, and slat material (aluminium or timber). Unlike internal venetians, they block up to 90% of solar heat before it hits the glass — cutting room temperatures by up to 10°C and slashing air-con bills in Melbourne's brutal February heat."
        takeaways={[
          "Block 90%+ of solar heat — vastly more effective than internal venetians or curtains",
          "Aluminium slats (Z-90 or C-80 profile) rated for Melbourne's UV and salt-air conditions",
          "Motorised with wind sensors — auto-retract above 50 km/h to prevent storm damage",
          "Available in 80+ powder-coat colours to match architect-specified facades",
          "Adjustable tilt: 0° fully open (view + winter sun) to 90° fully closed (privacy + total blockout)",
          "5-year warranty on slats and mechanism; 5-year on motor",
        ]}
        comparison={{
          heading: "External venetians vs. internal venetian blinds in Melbourne",
          rows: [
            { feature: "Heat rejection", tiptop: "Up to 90% (stops heat at glass)", generic: "30–40% (heat already in room)" },
            { feature: "Air-con load reduction", tiptop: "~25–35% in summer", generic: "~10% in summer" },
            { feature: "View when tilted open", tiptop: "Full external view + light", generic: "Slatted view through window" },
            { feature: "Lifespan in Melbourne sun", tiptop: "15–20 years (powder-coated aluminium)", generic: "8–10 years (timber/PVC)" },
            { feature: "Cost per window", tiptop: "$1,200–$3,500 installed", generic: "$300–$900 installed" },
            { feature: "Best for", tiptop: "North/west facades, heat-prone rooms", generic: "Bedrooms, privacy-only" },
          ],
        }}
        faqs={[
          { question: "How much do external venetian blinds cost in Melbourne?", answer: "Per window, expect $1,200–$3,500 installed. A standard 1.8m × 2.4m bedroom window with motorised C-80 aluminium slats sits around $1,800–$2,400. Larger 3m+ openings with Z-90 slats and wind sensors push toward $3,000–$3,500. Architects often specify them across the entire north and west facade of new builds in Brighton, Toorak, and Hawthorn." },
          { question: "What's the difference between external and internal venetian blinds?", answer: "External venetians sit outside the window and block sunlight before it hits the glass — they reject up to 90% of solar heat. Internal venetians sit inside the window and only reflect light after it's already entered the room, so they only cut heat by 30–40%. For Melbourne's hot summers and west-facing rooms, external venetians are dramatically more effective." },
          { question: "Are external venetians suitable for Melbourne weather?", answer: "Yes — when specified correctly. We use marine-grade powder-coated aluminium slats (not timber or PVC) and rate every system for at least 50 km/h wind retraction. We've installed thousands across Melbourne from bayside Brighton to the Dandenongs, and they handle hail, salt air, and summer extremes without issue." },
          { question: "Can external venetian blinds be motorised?", answer: "Yes — and we strongly recommend it. Motorisation lets you tilt the slats from open (winter sun) to closed (summer blockout) at the touch of a button. Integration with Somfy TaHoma, Apple HomeKit, and Google Home is standard. Sun sensors can auto-deploy them when temperatures climb." },
          { question: "Do I need council approval to install external venetians in Melbourne?", answer: "In most cases no — they're considered a window furnishing, not a structural addition. Heritage overlays in suburbs like Carlton, Fitzroy, and parts of Hawthorn may require a planning permit. We handle the heritage liaison if needed." },
          { question: "How long do external venetians last?", answer: "Powder-coated aluminium slats from German and Italian manufacturers (we use Warema and Schenker componentry) typically last 15–20 years in Melbourne conditions. Motors are warranted 5 years; we've seen them run 10+ years without service." },
        ]}
      />
      <CalendlyDialog />
    </Layout>
  );
};

export default ExternalVenetiansPage;
