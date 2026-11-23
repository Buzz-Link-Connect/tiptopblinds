import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, Shield, Sun, Ruler, Award, CloudRain, Wind, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";

// Images — using roof-systems.jpg per brand consistency requirement
import roofSystemsHero from "@/assets/products/roof-systems.jpg";
import retractableRoof from "@/assets/roof-systems/retractable-roof.jpg";
import frameRoofing from "@/assets/roof-systems/frame-roofing-cropped.jpg";
import qualityOutdoor from "@/assets/roof-systems/quality-outdoor.jpg";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";
import romanPatioAwning from "@/assets/roof-systems/roman-patio-awning.png";
import zipScreensPairing from "@/assets/roof-systems/zip-screens-pairing.jpg";

// Premium animated section component with parallax
const AnimatedSection = ({
  children,
  className = "",
  imageUrl,
  imagePosition = "right",
  overlayText = false,
  caption,
  imageClassName = "",
}: {
  children: React.ReactNode;
  className?: string;
  imageUrl?: string;
  imagePosition?: "left" | "right";
  overlayText?: boolean;
  caption?: string;
  imageClassName?: string;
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
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "External roof systems", caption)} className={`w-full h-full object-cover ${imageClassName}`} style={{ scale }} />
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
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "External roof systems", caption)} className={`w-full h-full object-cover ${imageClassName}`} style={{ scale }} />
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
              <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "External roof systems")} className="w-full h-full object-cover" />
            </motion.div>
          </div>
          <div className="lg:col-span-4">
            <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-0 lg:mt-24" style={{ y: y2 }}>
              <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "External roof systems")} className="w-full h-full object-cover" />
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

const externalRoofJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Outdoor", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "External Roof Systems", "item": "https://tiptopblinds.com.au/products/outdoor/external-roof-systems" }] }, { "@type": "Product", "name": "External Roof Systems Melbourne", "description": "Retractable roof systems and pergola covers for outdoor living. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tiptop Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "3000", "highPrice": "15000" }, "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" } }] };

const ExternalRoofSystemsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const featuredTestimonials = getFeaturedTestimonials("awnings");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "External roof systems and pergola blinds for Melbourne outdoor areas. Weather protection. Custom made. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "External Roof Systems Melbourne | Pergola | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "External roof systems and pergola blinds for Melbourne outdoor areas. Weather protection. Custom made. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/outdoor/external-roof-systems");
    return () => {
    };
  }, []);

  useEffect(() => {
    
    return () => {  };
  }, []);

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(externalRoofJsonLd) }} />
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
                name: "What are retractable roof systems?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Retractable roof systems are motorised or manual roofing solutions that extend to provide shade and rain protection over outdoor spaces, then retract fully when not in use. They are ideal for pergolas, patios, and commercial venues.",
                },
              },
              {
                "@type": "Question",
                name: "What is the FRAME retractable roofing solution?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The FRAME retractable roofing solution provides heat and glare protection. It is fixed above existing conservatories and pergolas, providing shade when necessary. When not in use, the roof retracts and fully disappears into a slim cassette.",
                },
              },
              {
                "@type": "Question",
                name: "What is the TERA retractable pergola?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The TERA retractable pergola is a premium product offering up to 105 sqm of protection at the touch of a button. Each system projects up to 7m with widths up to 15m, manufactured using high-grade aluminium profiles with unique water guard side channels.",
                },
              },
              {
                "@type": "Question",
                name: "What is the ROMAN pleated patio awning?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The ROMAN pleated patio awning is fixed under existing pergola structures. Either manual or motorised, the fabric glides in an aluminium track to create shade. It provides sun and rain protection and can include aluminium pergola posts.",
                },
              },
              {
                "@type": "Question",
                name: "Can roof systems be paired with zip screens?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, zip screens can be paired with retractable roof systems for the ultimate outdoor living experience. Zip screens attach to your pergola posts and provide weather-resistant walls, while the roof system covers overhead.",
                },
              },
              {
                "@type": "Question",
                name: "Are retractable roof systems suitable for commercial spaces?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Absolutely. The TERA retractable pergola is perfect for large commercial spaces, restaurants, cafés and rooftop venues, ensuring year-round use in Melbourne's unpredictable weather with up to 105 sqm coverage.",
                },
              },
            ],
          }),
        }}
      />

      {/* ── HERO ── */}
      <section className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={roofSystemsHero} alt="External retractable roof systems Melbourne" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center">
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            External Roof Systems
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Retractable Roof Systems Intro */}
      <AnimatedSection imageUrl={retractableRoof} imagePosition="left" caption="Retractable roof system — Melbourne rooftop installation" imageClassName="object-top">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Retractable Roofing</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Choose from our range of <span className="italic font-extralight">retractable roof systems</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          For optimum roof protection, sun or rain cover, Tiptop Blinds offer a selection of retractable roof systems and conservatory shading solutions. Our range of roof systems provide cover in contemporary, modern styles, allowing you to use an outdoor space year-round, providing protection from wind, rain, and sun for all-season luxury.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Whether you're looking to transform a residential patio into a weatherproof entertaining area or enclose a commercial rooftop venue, our retractable roof systems deliver the perfect balance of open-air freedom and on-demand protection. Each system is engineered for Melbourne's demanding climate, using premium materials and precision motorisation for effortless operation.
        </p>
        <ul className="space-y-3 mb-8">
          {["Protection from sun, rain & wind", "Contemporary modern styling", "Manual or fully motorised operation", "Residential & commercial applications", "Manufactured in Melbourne"].map((item) => (
            <li key={item} className="flex items-start gap-3 text-muted-foreground">
              <Check className="h-4 w-4 text-primary mt-1 shrink-0" />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </AnimatedSection>

      {/* FRAME Retractable Roofing */}
      <AnimatedSection imageUrl={frameRoofing} imagePosition="right" caption="FRAME retractable roofing system">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">FRAME System</p>
        <h3 className="text-2xl md:text-3xl font-light text-primary mb-4 leading-tight">
          Explore our <span className="italic font-extralight">FRAME</span> retractable roofing
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
          The FRAME retractable roofing solution provides heat and glare protection. The system is fixed above existing conservatories and pergolas, providing shade over the desired area when necessary. When not in use, the roof retracts and fully disappears into a slim cassette.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
          Designed for seamless integration with existing outdoor structures, the FRAME system's slim profile ensures it complements rather than dominates your architectural aesthetic. The motorised operation allows you to extend or retract coverage in seconds, adapting to Melbourne's rapidly changing weather conditions.
        </p>
      </AnimatedSection>

      {/* TERA Retractable Pergola - Overlay */}
      <AnimatedSection
        imageUrl={qualityOutdoor}
        imagePosition="left"
        overlayText
      >
        <div className="max-w-xl py-16 md:py-24">
          <p className="text-white/60 text-sm tracking-[0.25em] uppercase mb-4 font-light">TERA System</p>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
            Explore our <span className="italic font-extralight">TERA</span> retractable pergola
          </h2>
          <p className="text-white/80 leading-relaxed mb-6">
            For the ultimate roofing solution and protection from sun and rain, the TERA retractable pergola is a premium product that offers up to 105 sqm of protection at the touch of a button. Each system projects up to 7m, with widths customisable and available in any size up to 15m.
          </p>
          <p className="text-white/80 leading-relaxed mb-6">
            It is a designer product for residential or commercial spaces, with a fully customisable system manufactured using high-grade aluminium profiles and unique water guard side channels. Perfect for enclosing large commercial spaces, restaurants, cafés and rooftop venues, the TERA retractable pergola ensures year-round use in Melbourne's unpredictable weather.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-4 mb-8">
            {[
              { label: "Up to 105 sqm", detail: "coverage area" },
              { label: "Up to 7m", detail: "projection" },
              { label: "Up to 15m", detail: "width" },
              { label: "Motorised", detail: "operation" },
            ].map((stat) => (
              <div key={stat.label} className="border border-white/20 rounded-sm p-3">
                <p className="text-white font-medium text-lg">{stat.label}</p>
                <p className="text-white/60 text-xs uppercase tracking-wider">{stat.detail}</p>
              </div>
            ))}
          </div>
          <Button asChild size="lg" className="bg-transparent border border-white text-white hover:bg-white hover:text-primary">
            <Link to="/contact">Get a Custom Quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* ROMAN Pleated Patio Awning */}
      <AnimatedSection imageUrl={romanPatioAwning} imagePosition="right" caption="Roman pleated patio awning — residential installation">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">ROMAN System</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Explore the <span className="italic font-extralight">ROMAN</span> pleated patio awning
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Pleated patio awning systems are fixed under existing pergola structures or under conservatory roofs. Either manual or motorised, the fabric glides in an aluminium track to create shade over the structure. When not in use, the pleated fabric retracts to one side of the pergola.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Our flagship ROMAN pleated patio awning has been designed to provide sun and rain protection. It can be fixed over existing pergolas or customised to include aluminium pergola posts. If rain protection is your goal, the fabric can be set at an angle that allows rain to run off, keeping the space beneath completely dry.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The elegant pleated design adds a refined architectural element to your outdoor space, creating a visual feature that enhances the overall aesthetic while providing practical all-weather protection. Available in a range of premium fabrics to complement your home's exterior palette.
        </p>
      </AnimatedSection>

      {/* Pair with Zip Screens */}
      <AnimatedSection imageUrl={zipScreensPairing} imagePosition="left" caption="Zip screens paired with retractable roof system">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Complete Outdoor Solution</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Pair with zip screens for the ultimate <span className="italic font-extralight">outdoor living experience</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Zip screens are attached to your pergola posts. They provide a track or channel guided system that locks a blind in place as it glides up and down the channels. This tensioned blind can be operated manually or fully motorised, creating robust, weather-resistant walls for superior protection from sun, rain and wind, creating the perfect outdoor alfresco room.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Choose from a curated selection of Tiptop's retractable roof systems and add zip screen blinds to your pergola. With the click of a button, your roof and walls appear or disappear above you, providing the perfect level of versatility to enjoy a luxe outdoor space — a complete, enclosed outdoor room that adapts to your needs.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link to="/products/outdoor/zipscreens">
              Explore Zip Screens <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/contact">Get a Free Quote</Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* Features Grid */}
      <AnimatedSection>
        <div className="text-center mb-16">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Why Retractable Roof Systems</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
            Engineered for Melbourne's <span className="italic font-extralight">climate</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: Sun, title: "Sun & Glare Protection", desc: "Retractable roofing provides on-demand shade, protecting you and your guests from harsh UV rays and uncomfortable glare during Melbourne's intense summers." },
            { icon: CloudRain, title: "Rain Protection", desc: "Waterproof fabric options ensure your outdoor space remains usable even during sudden downpours. Set at an angle for effective rainwater run-off." },
            { icon: Wind, title: "Wind Resistant", desc: "Engineered to withstand Melbourne's gusty conditions. Pair with zip screens for complete wind protection on all sides." },
            { icon: Ruler, title: "Up to 105 sqm Coverage", desc: "The TERA system projects up to 7m with widths up to 15m, providing extensive coverage for large residential and commercial spaces." },
            { icon: Shield, title: "High-Grade Aluminium", desc: "Manufactured using premium aluminium profiles with unique water guard side channels for durability and longevity." },
            { icon: Award, title: "Motorised Operation", desc: "Extend or retract your roof at the touch of a button. Compatible with Somfy and Alpha motors, Alexa and Google Home." },
          ].map((feature) => (
            <div key={feature.title} className="p-8 bg-background rounded-sm border border-border/50">
              <feature.icon className="h-8 w-8 text-primary/60 mb-4" />
              <h3 className="text-lg font-medium text-primary mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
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
              <AccordionTrigger className="text-left">What are retractable roof systems?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Retractable roof systems are motorised or manual roofing solutions that extend to provide shade and rain protection over outdoor spaces, then retract fully when not in use. They are ideal for pergolas, patios, conservatories, and commercial venues, allowing you to enjoy outdoor spaces year-round regardless of weather conditions.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">What is the FRAME retractable roofing solution?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  The FRAME retractable roofing solution provides heat and glare protection. It is fixed above existing conservatories and pergolas, providing shade over the desired area when necessary. When not in use, the roof retracts and fully disappears into a slim cassette for a clean, unobtrusive appearance.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">What is the TERA retractable pergola?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  The TERA retractable pergola is a premium product offering up to 105 sqm of protection at the touch of a button. Each system projects up to 7m with widths customisable up to 15m. It is manufactured using high-grade aluminium profiles with unique water guard side channels, perfect for large commercial and residential spaces.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">What is the ROMAN pleated patio awning?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  The ROMAN pleated patio awning is fixed under existing pergola structures. Either manual or motorised, the fabric glides in an aluminium track to create shade. It provides sun and rain protection and can include aluminium pergola posts. The fabric can be set at an angle to allow rain run-off.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">Can roof systems be paired with zip screens?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, zip screens can be paired with retractable roof systems for the ultimate outdoor living experience. Zip screens attach to your pergola posts and provide weather-resistant walls, while the roof system covers overhead. With the click of a button, your roof and walls appear or disappear, providing complete versatility.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left">Are retractable roof systems suitable for commercial spaces?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Absolutely. The TERA retractable pergola is perfect for large commercial spaces, restaurants, cafés and rooftop venues, ensuring year-round use in Melbourne's unpredictable weather. With up to 105 sqm coverage and motorised operation, it's ideal for maximising outdoor seating and entertaining capacity.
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
            Cover your outdoor space <span className="italic font-extralight">in style</span>
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Visit our Clayton showroom to see our retractable roof systems on display, or book a complimentary consultation with our outdoor living specialists.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" onClick={openCalendly}>Visit Showroom</Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              <Link to="/contact">Book Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
      <CalendlyDialog />
    </Layout>
  );
};

export default ExternalRoofSystemsPage;
