import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, HelpCircle, Shield, Sun, Ruler, Award, Zap, Settings, Download } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import MelbourneSEOSection from "@/components/MelbourneSEOSection";

// Images
const heroBanner = "/images/folding-arm-awnings/hero-banner.jpg";
const whatAreFaa = "/images/folding-arm-awnings/what-are-faa.jpg";
const feng1 = "/images/folding-arm-awnings/feng-1.jpg";
const feng2 = "/images/folding-arm-awnings/feng-2.jpg";
const shanShowroom = "/images/folding-arm-awnings/shan-showroom.jpg";
const edge1 = "/images/folding-arm-awnings/edge-1.jpg";
const edge2 = "/images/folding-arm-awnings/edge-2.jpg";
const klipImg = "/images/folding-arm-awnings/klip.jpg";
import klipMobileImg from "@/assets/klip-awning.jpg";
const showroom4 = "/images/folding-arm-awnings/showroom-4-awnings.jpg";
const kumo1 = "/images/folding-arm-awnings/kumo-1.jpg";
const kumo2 = "/images/folding-arm-awnings/kumo-2.jpg";
const piumaImg = "/images/folding-arm-awnings/piuma.jpg";
const showroomFeng = "/images/folding-arm-awnings/showroom-feng.jpg";
const siena1 = "/images/folding-arm-awnings/siena-1.jpg";
const siena2 = "/images/folding-arm-awnings/siena-2.jpg";
const valanceImg = "/images/folding-arm-awnings/valance.jpg";
const fascia1 = "/images/folding-arm-awnings/fascia-1.jpg";
const fascia2 = "/images/folding-arm-awnings/fascia-2.jpg";
const sideBySide = "/images/folding-arm-awnings/side-by-side.jpg";
const passiveHouse = "/images/folding-arm-awnings/passive-house.jpg";
const openVsCassette = "/images/folding-arm-awnings/open-vs-cassette.jpg";
const klipOpen = "/images/folding-arm-awnings/klip-open.jpg";
const pelmetImg = "/images/folding-arm-awnings/pelmet.png";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";

// Premium animated section component with parallax
const AnimatedSection = ({
  children,
  className = "",
  imageUrl,
  mobileImageUrl,
  imagePosition = "right",
  overlayText = false,
  caption,
}: {
  children: React.ReactNode;
  className?: string;
  imageUrl?: string;
  mobileImageUrl?: string;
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
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                {mobileImageUrl && <motion.img src={mobileImageUrl} alt={contentImageAlt(mobileImageUrl, "Folding arm awnings", caption)} className="w-full h-full object-cover lg:hidden" style={{ scale }} />}
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Folding arm awnings", caption)} className={`w-full h-full object-cover ${mobileImageUrl ? 'hidden lg:block' : ''}`} style={{ scale }} />
                {caption && (
                  <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground">{caption}</p>
                  </div>
                )}
              </motion.div>
            )}
            <div className="px-6 lg:px-0">
              {children}
            </div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                {mobileImageUrl && <motion.img src={mobileImageUrl} alt={contentImageAlt(mobileImageUrl, "Folding arm awnings", caption)} className="w-full h-full object-cover lg:hidden" style={{ scale }} />}
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Folding arm awnings", caption)} className={`w-full h-full object-cover ${mobileImageUrl ? 'hidden lg:block' : ''}`} style={{ scale }} />
                {caption && (
                  <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground">{caption}</p>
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
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -40]);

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-5">
            <motion.div className="relative overflow-hidden rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y: y1 }}>
              <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Folding arm awnings")} className="absolute inset-0 w-full h-full object-cover" />
            </motion.div>
          </div>
          <div className="lg:col-span-4">
            <motion.div className="relative overflow-hidden rounded-sm aspect-[4/3] lg:aspect-[4/5]" style={{ y: y2 }}>
              <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Folding arm awnings")} className="absolute inset-0 w-full h-full object-cover" />
            </motion.div>
          </div>
          <div className="lg:col-span-3 flex flex-col justify-center pb-8">
            {children}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

// Spec band component for model specs
const SpecBand = ({ specs }: { specs: string[] }) => (
  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3 mt-6">
    {specs.map((spec) => (
      <div key={spec} className="flex items-center gap-2 min-w-0">
        <Check className="w-4 h-4 text-accent flex-shrink-0" />
        <span className="text-sm text-muted-foreground break-words">{spec}</span>
      </div>
    ))}
  </div>
);

const MELBOURNE_SUBURBS = ["Hawthorn","Kew","Brighton","Toorak","Glen Waverley","Mount Eliza","Caulfield","Malvern","Camberwell","Balwyn","Hampton","Sandringham","Mentone","Beaumaris","Cheltenham","Bentleigh","Mordialloc","Highett"];

const foldingArmJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
        { "@type": "ListItem", position: 2, name: "Awnings", item: "https://tiptopblinds.com.au/products/awnings" },
        { "@type": "ListItem", position: 3, name: "Folding Arm Awnings Melbourne", item: "https://tiptopblinds.com.au/products/awnings/folding-arm-awnings" },
      ],
    },
    {
      "@type": "Product",
      name: "Folding Arm Awnings Melbourne",
      description: "Premium folding arm awnings — retractable, motorised options with wind & rain sensors. Custom made in Clayton and installed across Melbourne. Cassette and open-arm models from Italian designer Mario Mazzer.",
      brand: { "@type": "Brand", name: "Tiptop Blinds" },
      category: "Retractable Folding Arm Awnings",
      areaServed: { "@type": "City", name: "Melbourne" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "AUD",
        lowPrice: "1500",
        highPrice: "8000",
        offerCount: "8",
        availability: "https://schema.org/InStock",
        seller: { "@type": "LocalBusiness", name: "Tiptop Blinds" },
      },
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "150", bestRating: "5" },
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://tiptopblinds.com.au/#localbusiness",
      name: "Tiptop Blinds",
      image: "https://tiptopblinds.com.au/og-image.jpg",
      telephone: "+61395444999",
      priceRange: "$$",
      address: { "@type": "PostalAddress", streetAddress: "46–50 Buckland Street", addressLocality: "Clayton", addressRegion: "VIC", postalCode: "3168", addressCountry: "AU" },
      areaServed: MELBOURNE_SUBURBS.map((name) => ({ "@type": "City", name })),
    },
  ],
};

const FoldingArmAwningsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const featuredTestimonials = getFeaturedTestimonials("awnings");

  useEffect(() => {
    
    return () => {  };
  }, []);

  const faqs = [
    {
      q: "What is a folding arm awning?",
      a: "A folding arm awning is a retractable shading system that extends horizontally using articulated arms, providing adjustable shade for patios, balconies, and alfresco areas. When not in use, the arms fold back and the fabric retracts — either into an exposed valance or a fully enclosed cassette housing.",
    },
    {
      q: "What's the difference between cassette and standard folding arm awnings?",
      a: "Standard (exposed) models like the Piuma and Klip feature a visible valance and pelmet that covers the retracted fabric. Cassette models like the Kumo, Edge, Feng, Shan and Siena fully enclose the fabric, arms, and hardware in a protective housing, offering a sleeker look and added durability against the elements.",
    },
    {
      q: "How wide can folding arm awnings span?",
      a: "Our largest folding arm awnings can span up to 14 metres wide and project up to 4 metres outward. The Shan model extends up to 10 metres (14 metres when coupled), while the Klip offers up to 14 metres wide with a 4.15-metre projection. Smaller models like the Piuma span up to 6 metres.",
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
    {
      q: "Can folding arm awnings be installed on high-rise balconies?",
      a: "Yes, folding arm awnings are ideal for high-rise balconies. At Tip Top Blinds, we often use a crane to lift and install the awning, creating a sleek, durable, and functional outdoor space even in challenging locations.",
    },
  ];


  useEffect(() => {
    const TITLE = "Folding Arm Awnings Melbourne | Free Quote | Tiptop Blinds";
    const DESC = "Shade your deck in seconds. Retractable folding arm awnings with motor and wind sensor options, custom made in our Clayton factory. Book a free measure & quote.";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', DESC);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', TITLE);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', DESC);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/awnings/folding-arm-awnings");
    return () => {
    };
  }, []);

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(foldingArmJsonLd) }} />
      {/* SEO */}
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

      {/* ── HERO ── */}
      <section className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={heroBanner} alt="Folding arm awnings Melbourne — premium retractable outdoor shading" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center">
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Folding Arm Awnings Melbourne
          </motion.h1>
          <motion.p
            className="text-sm md:text-base text-white/70 tracking-[0.15em] uppercase mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          >
            Retractable Shading for Melbourne Homes
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── 1. What Are Folding Arm Awnings? ── */}
      <AnimatedSection imageUrl={whatAreFaa} imagePosition="left" caption="Folding arm awning — Melbourne residence">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Retractable Shading</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          What are folding arm <span className="italic font-extralight">awnings?</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Folding arm awnings—also called retractable or alfresco awnings—are sleek, cantilevered shades usually wall-mounted. They extend over alfrescos, pergolas, decks, or balconies, making outdoor living more comfortable during Melbourne's warmer months.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Most folding arm awnings in Melbourne are motorised, extending for shade and retracting at the push of a button. When retracted, the space opens to the sky, letting natural light in—perfect for shade when needed and open living when not.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          At Tiptop Blinds, folding arm awnings come in two refined styles. Cassette awnings fully enclose the fabric and arms within a streamlined aluminium housing for a clean, architectural finish. The range includes six cassette models, with FENG, KUMO and YUKI featuring softer, rounded profiles, while SHAN, EDGE and SIENA offer a more defined, square architectural look.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Open awnings provide a more accessible option, with systems like PIUMA and KLIP retracting neatly toward the wall and protected by a slimline metal pelmet—balancing durability, style, and value.
        </p>
      </AnimatedSection>

      {/* ── Awnings at a Glance Table ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Product Range</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Folding arm awnings <span className="italic font-extralight">at a glance</span>
            </h2>
          </div>
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-foreground">Awning Model</th>
                  <th className="text-left py-3 px-4 font-medium text-foreground">Max Width</th>
                  <th className="text-left py-3 px-4 font-medium text-foreground">Max Projection</th>
                  <th className="text-center py-3 px-4 font-medium text-foreground">Manual</th>
                  <th className="text-center py-3 px-4 font-medium text-foreground">Motorised</th>
                  <th className="text-left py-3 px-4 font-medium text-foreground">Notes</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  { model: "Yuki (Cassette)", width: "500 cm", proj: "300 cm", manual: true, motor: true, notes: "Compact, \"baby brother\" of Kumo" },
                  { model: "Kumo (Cassette)", width: "600 cm", proj: "315 cm", manual: true, motor: true, notes: "Fully enclosed cassette" },
                  { model: "Feng (Cassette)", width: "700 cm", proj: "370 cm", manual: false, motor: true, notes: "Flagship; optional LED" },
                  { model: "Edge (Cassette)", width: "600 cm", proj: "365 cm", manual: true, motor: true, notes: "Architectural finish; optional LED" },
                  { model: "Shan (Cassette)", width: "1000 cm", proj: "400 cm", manual: false, motor: true, notes: "Up to 14 m when coupled" },
                  { model: "Siena (Cassette)", width: "600 cm", proj: "350 cm", manual: false, motor: true, notes: "Slimline cassette design" },
                  { model: "Piuma (Open)", width: "600 cm", proj: "315 cm", manual: true, motor: true, notes: "Sheet metal pelmet" },
                  { model: "Klip (Open)", width: "1400 cm", proj: "415 cm", manual: true, motor: true, notes: "Largest open awning" },
                ].map((row) => (
                  <tr key={row.model} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 font-medium text-foreground">{row.model}</td>
                    <td className="py-3 px-4">{row.width}</td>
                    <td className="py-3 px-4">{row.proj}</td>
                    <td className="py-3 px-4 text-center">{row.manual ? "✔" : "✖"}</td>
                    <td className="py-3 px-4 text-center">{row.motor ? "✔" : "✖"}</td>
                    <td className="py-3 px-4">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {[
              { model: "Yuki (Cassette)", width: "500 cm", proj: "300 cm", manual: true, motor: true, notes: "Compact, \"baby brother\" of Kumo" },
              { model: "Kumo (Cassette)", width: "600 cm", proj: "315 cm", manual: true, motor: true, notes: "Fully enclosed cassette" },
              { model: "Feng (Cassette)", width: "700 cm", proj: "370 cm", manual: false, motor: true, notes: "Flagship; optional LED" },
              { model: "Edge (Cassette)", width: "600 cm", proj: "365 cm", manual: true, motor: true, notes: "Architectural finish; optional LED" },
              { model: "Shan (Cassette)", width: "1000 cm", proj: "400 cm", manual: false, motor: true, notes: "Up to 14 m when coupled" },
              { model: "Siena (Cassette)", width: "600 cm", proj: "350 cm", manual: false, motor: true, notes: "Slimline cassette design" },
              { model: "Piuma (Open)", width: "600 cm", proj: "315 cm", manual: true, motor: true, notes: "Sheet metal pelmet" },
              { model: "Klip (Open)", width: "1400 cm", proj: "415 cm", manual: true, motor: true, notes: "Largest open awning" },
            ].map((row) => (
              <div key={row.model} className="bg-background rounded-sm border border-border/50 p-4">
                <h3 className="font-medium text-foreground mb-2">{row.model}</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span>Max Width</span><span className="text-foreground">{row.width}</span>
                  <span>Max Projection</span><span className="text-foreground">{row.proj}</span>
                  <span>Manual</span><span className="text-foreground">{row.manual ? "✔" : "✖"}</span>
                  <span>Motorised</span><span className="text-foreground">{row.motor ? "✔" : "✖"}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2 italic">{row.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── 2. FENG ── */}
      <DualImageSection image1={feng1} image2={feng2}>
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Flagship Model</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          FENG — flagship rounded <span className="italic font-extralight">design</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The FENG folding arm awning offers a refined balance of sculptural design and high-performance functionality, making it a standout retractable awning for homes across Melbourne. Designed by Italian designer Mario Mazzer, its distinctive rounded cassette fully encloses the fabric and arms, creating a smooth, architectural finish while protecting the system when retracted.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Motorised for effortless operation, the FENG extends to provide generous shade and retracts completely when not in use. With projections up to 3.70 metres, widths up to 7 metres, and an adjustable pitch from 3° to 45°, it offers excellent flexibility for a range of outdoor spaces. Integrated LED lighting in both the arms and cassette adds a functional and ambient layer, making it a premium alfresco shading solution.
        </p>
        <SpecBand specs={[
          "Maximum size 700 × 370 cm",
          "Motorised operation only",
          "LED lights on cassette and arms",
          "Optional wind and rain sensors",
          "Sleek rounded cassette design",
        ]} />
        <div className="mt-6">
          <Button asChild variant="premiumOutline" size="lg">
            <a href="/downloads/feng-folding-arm-awning-specs.pdf" target="_blank" rel="noopener noreferrer" download>
              <Download className="mr-2 h-4 w-4" /> Download FENG Specifications
            </a>
          </Button>
        </div>
      </DualImageSection>

      {/* ── FENG Showroom Special Feature ── */}
      <AnimatedSection
        imageUrl={showroomFeng}
        overlayText
        className="my-0"
      >
        <div className="max-w-2xl py-16 md:py-24">
          <p className="text-white/60 text-sm tracking-[0.25em] uppercase mb-4 font-light">Showroom Feature</p>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
            The FENG takes centre stage at our <span className="italic font-extralight">Clayton showroom</span>
          </h2>
          <p className="text-white/80 leading-relaxed mb-8">
            The FENG folding arm awning takes centre stage at the entrance of the Tiptop Blinds Clayton showroom in Melbourne. With integrated LED lighting in both the arms and cassette, it creates a striking first impression—an architectural showpiece that immediately captures attention and showcases premium outdoor shade design.
          </p>
          <Button asChild variant="outline" size="lg" className="border-white text-white bg-transparent hover:bg-white hover:text-foreground">
            <Link to="/showroom">Visit Our Showroom <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* ── Video: FENG ── */}
      <AnimatedSection>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">See It In Action</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              The FENG awning <span className="italic font-extralight">in motion</span>
            </h2>
          </div>
          <div className="aspect-video rounded-sm overflow-hidden">
            <YouTubeEmbed videoId="KyPvW4nXtWo" title="FENG folding arm awning demonstration" />
          </div>
        </div>
      </AnimatedSection>

      {/* ── 3. SHAN ── */}
      <AnimatedSection imageUrl={shanShowroom} imagePosition="left" caption="SHAN folding arm awning — Dandenong Road project" className="bg-secondary/30">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Broad Coverage</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          SHAN — sleek square cassette for <span className="italic font-extralight">modern spaces</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The SHAN folding arm awning delivers a bold, architectural presence, combining clean lines with reliable performance for homes across Melbourne. Featuring a fully enclosed square cassette, it protects the fabric and arms when retracted while maintaining a sharp, modern finish. Motorised for ease of use, the SHAN extends to provide generous shade and is tested to withstand winds up to 50 km/h.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          With projections up to 4 metres, widths reaching the impressive size of 10 metres, and an adjustable pitch from 3° to 40°, it offers a practical and refined alfresco shading solution.
        </p>
        <SpecBand specs={[
          "Maximum size: 1,000 × 400 cm",
          "Motorised operation only",
          "Cassette with square profile",
          "Compatible with home automation",
          "Optional wind and rain sensors",
        ]} />
        <div className="mt-6">
          <Button asChild variant="premiumOutline" size="lg">
            <a href="/downloads/shan-folding-arm-awning-specs.pdf" target="_blank" rel="noopener noreferrer" download>
              <Download className="mr-2 h-4 w-4" /> Download SHAN Specifications
            </a>
          </Button>
        </div>
      </AnimatedSection>

      {/* ── Special Feature: High-Rise Balcony ── */}
      <motion.section
        className="section-padding bg-foreground"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-background/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Special Feature</p>
              <h2 className="text-3xl md:text-4xl font-light text-background mb-6 leading-tight">
                Folding arm awnings for <span className="italic font-extralight">high-rise balconies</span>
              </h2>
              <p className="text-background/70 leading-relaxed mb-6">
                Folding arm awnings are ideal for high-rise balconies, providing adjustable shade and comfort. At Tip Top Blinds, we often use a crane to lift and install the awning, creating a sleek, durable, and functional outdoor space even in challenging locations.
              </p>
              <Button asChild variant="premiumOutline" size="lg" className="border-background/30 text-background hover:bg-background hover:text-foreground">
                <Link to="/contact">Book a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="max-w-sm mx-auto lg:mx-0 lg:ml-auto rounded-sm overflow-hidden">
              <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
                <iframe
                  src={`https://www.youtube.com/embed/UKfTnwTA_sg?autoplay=1&mute=1&loop=1&playlist=UKfTnwTA_sg&rel=0&modestbranding=1&playsinline=1&controls=0`}
                  title="High-rise balcony folding arm awning installation"
                  className="absolute inset-0 w-full h-full border-0 rounded-sm"
                  allow="autoplay; encrypted-media"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── 4. EDGE ── */}
      <DualImageSection image1={edge1} image2={edge2}>
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Precision Design</p>
        <h3 className="text-2xl md:text-3xl font-light text-primary mb-4 leading-tight">
          EDGE — prism-shaped <span className="italic font-extralight">cassette</span>
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
          The EDGE combines sharp geometry with advanced functionality, featuring a unique prism-shaped cassette that fully encloses all mechanical components. Integrated LED lighting within both the cassette and arms enhances usability and creates a striking visual effect.
        </p>
        <SpecBand specs={[
          "600 × 365 cm max",
          "Manual or motorised",
          "LED on arms & cassette",
        ]} />
        <div className="mt-6">
          <Button asChild variant="premiumOutline" size="lg">
            <a href="/downloads/edge-folding-arm-awning-specs.pdf" target="_blank" rel="noopener noreferrer" download>
              <Download className="mr-2 h-4 w-4" /> Download EDGE Specifications
            </a>
          </Button>
        </div>
      </DualImageSection>

      {/* ── EDGE detail text ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-3xl mx-auto">
          <p className="text-muted-foreground leading-relaxed mb-6">
            Defined by its unique prism-shaped cassette, the EDGE folding arm awning fully encloses all mechanical components within a clean, monolithic form—delivering a seamless, minimalist appearance from every angle. Engineered for versatility, it can be installed to both wall and ceiling applications, with a wide inclination range from 3° to 90°.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Available in both manual and motorised operation, it extends to provide generous shade and retracts neatly into its cassette when not in use. With spans up to 6 metres wide and 3.65 metres projection, an 80mm roller tube, and certified stainless-steel components, it is built for durability and performance.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            {[
              "Maximum size 600 × 365 cm",
              "Manual or motorised operation",
              "LED lights on arms and cassette",
              "Optional wind and rain sensors",
              "Compatible with home automation",
            ].map((spec) => (
              <div key={spec} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-xs text-muted-foreground">{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── 5. KLIP ── */}
      <AnimatedSection imageUrl={klipImg} mobileImageUrl={klipMobileImg} imagePosition="right" caption="KLIP folding arm awning — expansive outdoor shading">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Maximum Coverage</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          KLIP — massive widths up to <span className="italic font-extralight">14 metres</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The KLIP folding arm awning is a traditional-style, open-design folding arm awning, built for large-scale shading solutions. Unlike cassette awnings, the KLIP is the biggest folding arm awning in the range, achieving widths up to 14 metres and projections up to 3.5 metres—perfect for expansive alfresco areas or open wall applications. The awning is covered by a sheet metal pelmet that protects it from the elements.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Available in manual or motorised operation, the KLIP is engineered to withstand winds up to 50 km/h. It combines impressive scale, reliability, and traditional style, backed by a 5-year hardware warranty.
        </p>
        <SpecBand specs={[
          "14 m width × 3.5 m projection",
          "Manual or motorised operation",
          "Open style with pelmet protection",
          "Optional wind and rain sensors",
          "Compatible with home automation",
        ]} />
        <div className="mt-6">
          <Button asChild variant="premiumOutline" size="lg">
            <a href="/downloads/klip-system-leaflet.pdf" target="_blank" rel="noopener noreferrer" download>
              <Download className="mr-2 h-4 w-4" /> Download KLIP Specifications
            </a>
          </Button>
        </div>
      </AnimatedSection>

      {/* ── Showroom 4 Awnings Special Feature ── */}
      <AnimatedSection
        imageUrl={showroom4}
        overlayText
        className="my-0"
      >
        <div className="max-w-2xl py-16 md:py-24">
          <p className="text-white/60 text-sm tracking-[0.25em] uppercase mb-4 font-light">Visit Our Showroom</p>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
            Four folding arm awnings <span className="italic font-extralight">on display</span>
          </h2>
          <p className="text-white/80 leading-relaxed mb-8">
            At the Tiptop Blinds showroom in Melbourne, four folding arm awnings are on display, each fully motorised for demonstration. Visitors can press a button to watch the awnings extend and retract, experiencing firsthand the size, style, and functionality to help decide which model best suits their outdoor space.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90" onClick={openCalendly}>
            Book a Showroom Visit <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </AnimatedSection>

      {/* ── 6. KUMO ── */}
      <DualImageSection image1={kumo1} image2={kumo2}>
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Most Popular</p>
        <h3 className="text-2xl md:text-3xl font-light text-primary mb-4 leading-tight">
          KUMO — our most popular <span className="italic font-extralight">cassette awning</span>
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
          The KUMO is Tiptop Blinds' most popular cassette-style awning, combining sleek design with reliable performance. Its fully enclosed round cassette protects the fabric and arms. Available in manual or motorised operation with up to 5.5m width and 3m projection.
        </p>
        <SpecBand specs={[
          "600 × 315 cm max",
          "Manual or motorised",
          "LED lights available",
          "Wind sensors optional",
        ]} />
      </DualImageSection>

      {/* ── 6b. YUKI ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Compact Cassette</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
            YUKI — the little brother to <span className="italic font-extralight">Kumo</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            The Yuki awning is a compact, fully enclosed folding arm system that offers smooth, reliable performance in a range of outdoor settings. It features a sleek cassette and, with adjustable pitch from 3° to 90°, the ability to be manually operated or motorised, and up to 5 m width and 3.09 m projection, Yuki is designed as the "baby brother" to the larger Kumo system—offering similar quality in a more streamlined package.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            {[
              "Up to 5m width",
              "3.09m projection",
              "Wind rated to 38 km/h",
              "Manual or motorised",
              "Rain & wind sensors",
            ].map((spec) => (
              <div key={spec} className="flex flex-col items-center gap-2">
                <Check className="h-5 w-5 text-accent" />
                <span className="text-xs text-muted-foreground tracking-wide text-center">{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── 7. PIUMA ── */}
      <AnimatedSection imageUrl={piumaImg} imagePosition="left" caption="PIUMA folding arm awning — affordable luxury">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Affordable Luxury</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          PIUMA — affordable luxury for every <span className="italic font-extralight">outdoor space</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The PIUMA folding arm awning is our best-selling affordable luxury option, delivering the same functionality as premium awnings without the higher price. This open-style awning features a protective sheet metal pelmet, robust European design, and stainless steel fixings for outstanding mechanical performance and maximum durability.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Versatile and practical, the PIUMA can be installed on walls or ceilings, with arms adjustable in single-degree increments and an inclination range from 5° to 90°. Tested to withstand winds up to 50 km/h, it extends up to 6 metres wide with a 3-metre projection. Available in White or Graphite, with an optional aluminium protection hood.
        </p>
        <SpecBand specs={[
          "Maximum width: 7 m",
          "Maximum projection: 3.04 m",
          "Wind resistance: Class 2",
          "Motorised or manual operation",
        ]} />
        <div className="mt-6">
          <Button asChild variant="premiumOutline" size="lg">
            <a href="/downloads/piuma-folding-arm-awning-flyer.pdf" target="_blank" rel="noopener noreferrer" download>
              <Download className="mr-2 h-4 w-4" /> Download PIUMA Specifications
            </a>
          </Button>
        </div>
      </AnimatedSection>

      {/* ── Special Feature: House of Harvee ── */}
      <motion.section
        className="relative min-h-[600px] lg:min-h-[700px] overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-[60%] lg:w-[55%]">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <div className="h-full" style={{ aspectRatio: '9/16' }}>
                  <YouTubeEmbed videoId="sJtd-VYawJk" title="House of Harvee x Tiptop Blinds — Piuma folding arm awning" className="w-full h-full" />
                </div>
              </div>
            </div>
          </div>
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/80 via-40% to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-8 py-20 lg:py-28 flex items-center min-h-[600px] lg:min-h-[700px]">
          <div className="max-w-xl">
            <p className="text-background/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">House of Harvee × Tiptop Blinds</p>
            <h2 className="text-3xl md:text-4xl font-light text-background mb-6 leading-tight">
              Krystal's resort-style <span className="italic font-extralight">alfresco</span>
            </h2>
            <p className="text-background/70 leading-relaxed mb-6">
              Tip Top Blinds collaborated with Krystal from House of Harvee to enhance her resort-style alfresco area. We installed the Piuma folding arm awning in Ricky's Docryl Walnut Stripe fabric, perfectly complementing the space. The awning provides stylish, adjustable shade with durable, high-quality materials, creating a functional and elegant outdoor area that blends comfort and design seamlessly.
            </p>
            <Button asChild variant="premiumOutline" size="lg" className="border-background/30 text-background hover:bg-background hover:text-foreground">
              <Link to="/contact">Book a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* ── 8. SIENA ── */}
      <DualImageSection image1={siena1} image2={siena2}>
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Advanced Technology</p>
        <h3 className="text-2xl md:text-3xl font-light text-primary mb-4 leading-tight">
          SIENA — signature <span className="italic font-extralight">slimline cassette</span>
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
          The SIENA is the ultimate in folding arm technology, featuring a fully enclosed slimline cassette for superior weather protection. Its sleek front rail retracts completely into the extruded aluminium headbox, creating a clean, architectural finish.
        </p>
        <SpecBand specs={[
          "600 × 350 cm max",
          "Motorised only",
          "Home automation ready",
          "Wind & rain sensors",
        ]} />
      </DualImageSection>

      {/* ── 9. Choosing the Right Valance ── */}
      <AnimatedSection imageUrl={valanceImg} imagePosition="right" caption="Open-style awning with scalloped valance">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Design Details</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Choosing the right <span className="italic font-extralight">valance</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The valance on an open-style folding arm awning is more than a decorative touch—it conceals the hardware and arms when the awning is fully retracted, creating a clean, polished appearance. Customers can choose the valance shape as either straight or scalloped, or opt for no valance at all for a minimalist look.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Additionally, the piping colour on the valance can be customised to complement the fabric, allowing the awning to suit both the style of the home and personal taste while keeping the mechanism neatly hidden when not in use.
        </p>
      </AnimatedSection>

      {/* ── 10. Fascia Brackets ── */}
      <DualImageSection image1={fascia1} image2={fascia2}>
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Installation</p>
        <h3 className="text-2xl md:text-3xl font-light text-primary mb-4 leading-tight">
          Fascia bracket <span className="italic font-extralight">installation</span>
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
          Fascia brackets allow folding arm awnings to be installed above the roofline, securely fixed into the roof trusses for maximum stability. These specially designed brackets make it possible to fit awnings on challenging or unconventional homes.
        </p>
      </DualImageSection>

      {/* ── 11. Side-by-Side Awnings ── */}
      <AnimatedSection imageUrl={sideBySide} imagePosition="left" caption="Side-by-side folding arm awnings — irregular space">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Creative Solutions</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Side-by-side awnings for <span className="italic font-extralight">irregular spaces</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          When an outdoor area isn't a perfect square or rectangle, a single folding arm awning may not provide complete shade. Installing two side-by-side awnings ensures the entire space is covered, creating even, consistent shade across irregular layouts.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          This solution keeps every part of the area protected from the sun while maintaining a seamless, polished appearance.
        </p>
      </AnimatedSection>

      {/* ── 12. Passive House ── */}
      <AnimatedSection imageUrl={passiveHouse} imagePosition="right" caption="KUMO awning — Northcote passive house project">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Energy Efficiency</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Folding arm awnings & <span className="italic font-extralight">passive house ratings</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          More Melbourne homeowners and builders are aiming for passive house certification and reducing carbon emissions. Folding arm awnings and alfresco shade systems are a key solution, blocking direct sun from north- and west-facing windows to prevent overheating.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          For example, at a Northcote home by Napoleon Developments, a KUMO folding arm awning protects the north-facing living space, keeping it cooler while maintaining natural light and comfort. These shading systems help achieve better energy performance while enhancing the home's livability.
        </p>
      </AnimatedSection>

      {/* ── 13. Open vs Cassette ── */}
      <AnimatedSection imageUrl={openVsCassette} imagePosition="left" caption="Open vs cassette — choosing the right style">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">The Debate</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Open vs cassette — <span className="italic font-extralight">which one to choose?</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          When choosing a folding arm awning, the classic debate is between open-style and cassette-style systems. Open awnings offer a more affordable luxury option with a protective pelmet and are ideal for medium-sized spaces, while cassette awnings fully enclose the fabric and arms for a sleek, architectural finish and enhanced weather protection.
        </p>
        <div className="space-y-3 mt-6">
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Open Awnings</p>
            <ul className="space-y-1.5">
              {["More accessible price point", "Larger projections possible (up to 14 m for KLIP)", "Sheet metal pelmet protects hardware"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Cassette Awnings</p>
            <ul className="space-y-1.5">
              {["Fully enclosed for superior protection", "Integrated LED lighting options", "Sleek, modern architectural look"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AnimatedSection>

      {/* ── 14. Protective Pelmet ── */}
      <AnimatedSection imageUrl={pelmetImg} imagePosition="right" caption="Open awning with protective sheet metal pelmet">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Open Awning Detail</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Open awnings with protective <span className="italic font-extralight">pelmet</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Open folding arm awnings offer a stylish and practical shading solution, with fabric and arms exposed when extended. To protect the mechanism and fabric from the elements, a slim sheet metal pelmet is installed above the awning. This not only shields the awning from rain and dust but also gives it a clean, finished look that complements the home's exterior.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Combining durability, functionality, and aesthetic appeal, open awnings with a protective pelmet provide reliable outdoor shading while maintaining a sleek, architectural presence over decks, alfrescos, and patios.
        </p>
      </AnimatedSection>

      {/* ── Video Carousel ── */}
      <AnimatedSection className="bg-muted/30">
        <div className="text-center mb-10">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Inspiration</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
            Folding arm awning <span className="italic font-extralight">projects</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["PhTwaRRfpRg", "adoYX793sPQ", "FM095hBJlTk"].map((id) => (
            <div key={id} className="aspect-[9/16] max-w-md mx-auto w-full rounded-sm overflow-hidden">
              <YouTubeEmbed videoId={id} title="Folding arm awning project showcase" />
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── More Video Inspiration ── */}
      <AnimatedSection>
        <div className="text-center mb-10">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">More Inspiration</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
            Awning <span className="italic font-extralight">gallery</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["jlH4LcCA_h0", "r3EcfoZVxzs", "z9lOYvBs-7E"].map((id) => (
            <div key={id} className="aspect-[9/16] max-w-md mx-auto w-full rounded-sm overflow-hidden">
              <YouTubeEmbed videoId={id} title="Folding arm awning installation showcase" />
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── Testimonials ── */}
      {featuredTestimonials.length > 0 && (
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
      )}

      {/* ── FAQ Section ── */}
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
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>

      {/* ── Price Guide ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Investment Guide</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Folding arm awnings Melbourne — <span className="italic font-extralight">price guide</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Indicative supply-and-install pricing for folding arm awnings in Melbourne. Final price depends on size, fabric, motor and site access.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { tier: "Open Arm — Manual", from: "$1,500", desc: "Compact Piuma open-arm awning, manual crank, standard acrylic fabric. Ideal for windows and small balconies." },
              { tier: "Cassette — Motorised", from: "$3,500", desc: "Yuki / Kumo / Edge cassette with Somfy motor and remote. Fully enclosed for a sleeker architectural look." },
              { tier: "Premium — LED + Sensors", from: "$5,500", desc: "Feng or Shan flagship cassette with integrated LED, wind & rain sensors and smart-home control." },
            ].map((p) => (
              <div key={p.tier} className="bg-background rounded-sm border border-border/50 p-6 text-center">
                <p className="text-xs tracking-[0.25em] uppercase text-primary/60 mb-3">{p.tier}</p>
                <p className="text-3xl font-light text-primary mb-3">from <span className="italic">{p.from}</span></p>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── Areas We Install ── */}
      <AnimatedSection>
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Local Service</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight mb-6">
            Folding arm awnings installed across <span className="italic font-extralight">Melbourne</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            From our Clayton factory and showroom we measure, manufacture and install folding arm awnings for homes across Melbourne — including:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {MELBOURNE_SUBURBS.map((s) => (
              <Link
                key={s}
                to="/products/awnings/folding-arm-awnings"
                className="text-sm text-muted-foreground hover:text-primary border border-border/60 hover:border-primary/40 rounded-sm px-3 py-1.5 transition-colors"
              >
                {s}
              </Link>
            ))}
          </div>
          <p className="text-xs text-muted-foreground/80 mt-6">
            Don't see your suburb? We service all of metropolitan Melbourne — <Link to="/contact" className="underline hover:text-primary">request a free measure & quote</Link>.
          </p>
        </div>
      </AnimatedSection>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0">
          <img loading="lazy" decoding="async" src={showroomHeroBanner} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6">
            Transform your <span className="italic font-extralight">outdoor space</span>
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Visit our Clayton showroom to explore our full range of folding arm awnings, or book a complimentary in-home consultation with our outdoor living specialists.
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
        keyword="Retractable Awnings Melbourne"
        heading="Retractable awnings built for Melbourne's four-seasons-in-a-day weather"
        pagePath="/products/awnings/folding-arm-awnings"
        tldr="Retractable folding-arm awnings in Melbourne typically cost $2,500–$6,500 fully installed, depending on width, motorisation, and fabric. Tip Top Blinds supplies German-engineered components, Australian-made acrylic fabrics rated for 10+ years of UV, and motorised wind sensors that auto-retract in gusts above 40 km/h — protecting alfresco areas from Melbourne's summer sun and sudden squalls."
        takeaways={[
          "Span up to 7m wide and 4m projection — covers most Melbourne alfresco and deck areas in a single unit",
          "Motorised with wind & sun sensors: auto-extends in sun, auto-retracts in wind — essential for Melbourne's volatile weather",
          "10-year UV-rated acrylic fabric (Sunbrella, Docril) — won't fade like cheap polyester awnings",
          "Cuts indoor temperatures behind glass by up to 15°C — reduces summer air-con bills",
          "Free in-home measure across Melbourne metro; install lead time 2–4 weeks",
          "5-year warranty on mechanism, 5-year warranty on fabric",
        ]}
        comparison={{
          heading: "Folding-arm awnings vs. fixed pergolas vs. shade sails",
          rows: [
            { feature: "Retractable", tiptop: "Yes — full retract in seconds", generic: "No (fixed) / partial (sails)" },
            { feature: "Wind protection", tiptop: "Auto-retract sensors", generic: "Permanent exposure" },
            { feature: "Council approval", tiptop: "Usually not required", generic: "Often required for pergolas" },
            { feature: "Winter sun", tiptop: "Retract to let sun in", generic: "Blocks year-round" },
            { feature: "Lifespan", tiptop: "15–20 years", generic: "8–12 years (shade sails)" },
            { feature: "Cost (4m unit)", tiptop: "$3,500–$5,500 installed", generic: "$8,000+ for fixed pergola" },
          ],
        }}
        faqs={[
          { question: "How much does a retractable awning cost in Melbourne?", answer: "A motorised folding-arm awning for a typical Melbourne alfresco (4m wide × 3m projection) runs $3,500–$5,500 fully installed. Larger 6m units with wind and sun sensors are $5,500–$7,500. Manual-crank versions save around $400–$600 but most Melbourne customers choose motorised because of how often the weather changes." },
          { question: "Will my retractable awning survive Melbourne wind?", answer: "Yes — folding-arm awnings are rated for use up to roughly 40 km/h sustained wind. We strongly recommend a wind sensor that auto-retracts the awning before damage occurs. Sensors add about $250 and pay for themselves the first time a Melbourne southerly buster rolls through." },
          { question: "Do I need council permission for a retractable awning in Melbourne?", answer: "In most Melbourne councils (Boroondara, Stonnington, Glen Eira, Bayside, Monash) retractable awnings under 20m² don't need a permit because they're not permanent structures. Heritage overlays are the exception — we check before quoting." },
          { question: "How long does installation take?", answer: "From measure to install is typically 2–4 weeks. Manufacturing takes 2–4 weeks (we use German-engineered Markilux and Weinor components) and install on-site is half a day for most units." },
          { question: "Can the awning be motorised and integrated with smart home?", answer: "Yes. We install Somfy io-homecontrol motors that integrate with TaHoma, Apple HomeKit, Google Home, and Alexa. Add a sun sensor and the awning extends automatically when sun hits the deck." },
          { question: "What fabric should I choose for Melbourne UV?", answer: "Sunbrella or Docril acrylic — both carry 5-year fade warranties and are designed for Australian UV. Avoid polyester awnings sold cheaply online; they typically fade and degrade within 3–5 years in Melbourne sun." },
        ]}
      />
      <CalendlyDialog />
    </Layout>
  );
};

export default FoldingArmAwningsPage;
