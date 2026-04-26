import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Truck, Sun, Zap, Download, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";

// Images
import skylightBlindsNew from "@/assets/showroom/skylight-blinds-new.png";
import skylightBlinds from "@/assets/skylight-blinds/essential-sun-coverage.webp";
import rollerBlindsShowroom from "@/assets/showroom/roller-blinds-showroom.jpg";
import sunControl from "@/assets/skylight-blinds/sun-control.webp";
import factoryWorker1 from "@/assets/showroom/factory-worker-1.jpg";
import factoryWorker2 from "@/assets/showroom/factory-worker-2.jpg";
import interiorDesigners from "@/assets/showroom/interior-designers.png";
import fabricLibrary from "@/assets/showroom/fabric-library.png";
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
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Skylight Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Skylight Blinds • Melbourne Project"}</p>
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

// Spec box component
const SpecBox = ({ title, items }: { title: string; items: string[] }) => (
  <div className="bg-secondary border border-border rounded-sm p-6 mb-8">
    <h3 className="font-semibold text-foreground mb-4 text-sm label-uppercase">{title}</h3>
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
          <span className="text-sm text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const MELBOURNE_SUBURBS = ["Hawthorn","Kew","Brighton","Toorak","Glen Waverley","Mount Eliza","Caulfield","Malvern","Camberwell","Balwyn","Hampton","Sandringham","Mentone","Beaumaris","Cheltenham","Bentleigh","Mordialloc","Highett"];

/**
 * SINGLE SOURCE OF TRUTH for the Skylight Blinds FAQ.
 *
 * Both the visible <Accordion> and the FAQPage JSON-LD are derived from this
 * array so they can never drift apart (which would break Google's rich-result
 * eligibility — Google requires the structured-data answer to match the
 * visible answer on the page).
 *
 * To add/edit/remove a question, edit ONLY this array.
 */
type SkylightFaq = {
  /** Stable id used as the Accordion `value` */
  id: string;
  /** Question text — must match exactly between the Accordion trigger and the JSON-LD `name` */
  question: string;
  /** Visible answer (allows <strong>, etc.) */
  answerHtml: string;
  /** Plain-text version used for JSON-LD `acceptedAnswer.text` (no HTML tags, no entities) */
  answerPlain: string;
};

const SKYLIGHT_FAQS: readonly SkylightFaq[] = [
  {
    id: "q1",
    question: "What types of skylight blinds do you offer?",
    answerHtml: "We offer translucent skylight blinds for everyday light filtering and UV protection, as well as fully blockout fabrics for complete sun protection. All our skylight blinds are fully motorised for effortless operation.",
    answerPlain: "We offer translucent skylight blinds for everyday light filtering and UV protection, as well as fully blockout fabrics for complete sun protection. All our skylight blinds are fully motorised for effortless operation.",
  },
  {
    id: "q2",
    question: "Are skylight blinds motorised?",
    answerHtml: "Yes, all our skylight blinds are fully motorised as standard, since they're installed in hard-to-reach locations. We use premium Somfy or Alpha motors, and they can be controlled via remote, smartphone, Alexa or Google Home.",
    answerPlain: "Yes, all our skylight blinds are fully motorised as standard. We use premium Somfy or Alpha motors, and they can be controlled via remote, smartphone, Alexa or Google Home.",
  },
  {
    id: "q3",
    question: "Will skylight blinds help with heat and energy efficiency?",
    answerHtml: "Absolutely. Our skylight blinds are made with sun-proof fabric that resists warping in heat and provides excellent thermal insulation. They help regulate indoor temperatures by blocking heat in summer and retaining warmth in winter, reducing your energy costs.",
    answerPlain: "Our skylight blinds are made with sun-proof fabric that resists warping in heat and provides excellent thermal insulation, reducing energy costs.",
  },
  {
    id: "q4",
    question: "Do you offer a measure and install service?",
    answerHtml: "Yes, we manage the entire process — we measure, manufacture in our Melbourne factory, and install your skylight blinds to ensure a perfect fit every time. This is backed by our Impeccable Fit Guarantee.",
    answerPlain: "Yes, we manage the entire process — measure, manufacture in our Melbourne factory, and install to ensure a perfect fit every time.",
  },
  {
    id: "q5",
    question: "What warranty do you offer on skylight blinds?",
    answerHtml: "All Tiptop skylight blinds come with a comprehensive 5-year warranty covering both the blind and the motorisation system, giving you peace of mind with your investment.",
    answerPlain: "All Tiptop skylight blinds come with a comprehensive 5-year warranty covering both the blind and the motorisation system.",
  },
  {
    id: "q6",
    question: "What motorised options are available for skylight blinds?",
    answerHtml: "We offer three motorised options tailored to your skylight: <strong>Somfy battery-powered motors</strong> (no wiring, ideal for retrofits and rechargeable via USB-C every 12–18 months), <strong>Somfy hardwired 240V motors</strong> (silent, permanent power — best for new builds and renovations) and <strong>solar-powered motors</strong> with a small roof-mounted panel for completely cable-free operation. All options support remote control, wall switches, smartphone control via the Somfy TaHoma app, and full integration with Alexa, Google Home and Apple HomeKit. Sun and timer automation can open or close your skylight blinds based on temperature, light levels or time of day.",
    answerPlain: "We offer three motorised options: Somfy battery-powered motors (no wiring, USB-C rechargeable every 12–18 months), Somfy hardwired 240V motors (silent, permanent power) and solar-powered motors with a small roof-mounted panel. All options support remote, wall switch, smartphone control via the Somfy TaHoma app, and integration with Alexa, Google Home and Apple HomeKit, with sun and timer automation.",
  },
  {
    id: "q7",
    question: "How long does installation take from measure to install?",
    answerHtml: "The full process typically takes <strong>3–5 weeks</strong> from your free in-home measure to final installation. After your free measure & quote (booked within 24–48 hours), we manufacture your skylight blinds in our Clayton factory over <strong>2–3 weeks</strong>. Installation itself usually takes <strong>30–60 minutes per skylight</strong> and is completed by our own technicians (not subcontractors). Hardwired motors may add an electrician visit; battery and solar motors install in a single visit. We confirm a 2-hour arrival window the day before so there's no waiting around.",
    answerPlain: "The full process typically takes 3–5 weeks from your free in-home measure to final installation. Manufacturing takes 2–3 weeks in our Clayton factory. Installation is 30–60 minutes per skylight by our own technicians. Battery and solar motors install in a single visit; hardwired motors may require an electrician. We confirm a 2-hour arrival window the day before.",
  },
  {
    id: "q8",
    question: "How do I measure my skylight for a blind?",
    answerHtml: "We always recommend a <strong>free professional measure</strong> for skylights — angles, pitch and reveal depth vary, and a 3mm error can leave light gaps. If you'd like an indicative quote first, measure the <strong>inside of the skylight reveal</strong> at three points (top, middle, bottom for width; left, middle, right for height) and use the <strong>smallest measurement</strong>. Note the <strong>reveal depth</strong> (we need a minimum of 50mm for an inside fit) and the <strong>skylight brand</strong> (Velux, Atlite, Skydome, etc.) — this helps us recommend the correct bracket system. For roof-pitched skylights, also note the <strong>angle of installation</strong>. Our installer will then verify everything on-site before manufacture.",
    answerPlain: "We recommend a free professional measure. For an indicative quote, measure the inside of the skylight reveal at three points (top, middle, bottom for width; left, middle, right for height) and use the smallest measurement. Note the reveal depth (50mm minimum for inside fit), the skylight brand (Velux, Atlite, Skydome) and the angle of installation. Our installer verifies on-site before manufacture.",
  },
] as const;

/** Build the FAQPage JSON-LD from the same source array used by the Accordion. */
const skylightFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SKYLIGHT_FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answerPlain },
  })),
};

/**
 * Dev-only invariant. Throws in development if the FAQ data is misconfigured
 * (duplicate ids, blank fields, or HTML left in plain-text answers) so issues
 * are caught immediately during local development instead of silently shipping
 * to production and breaking Google rich-result validation.
 *
 * Stripped from production builds via `import.meta.env.DEV`.
 */
if (import.meta.env.DEV) {
  const ids = new Set<string>();
  for (const f of SKYLIGHT_FAQS) {
    if (!f.id || !f.question.trim() || !f.answerHtml.trim() || !f.answerPlain.trim()) {
      throw new Error(`[SkylightFAQ] Empty field in FAQ "${f.id || "(no id)"}"`);
    }
    if (ids.has(f.id)) {
      throw new Error(`[SkylightFAQ] Duplicate FAQ id "${f.id}"`);
    }
    ids.add(f.id);
    if (/<[a-z][\s\S]*?>/i.test(f.answerPlain)) {
      throw new Error(`[SkylightFAQ] answerPlain for "${f.id}" must not contain HTML tags (used in JSON-LD).`);
    }
  }
  if (skylightFaqJsonLd.mainEntity.length !== SKYLIGHT_FAQS.length) {
    throw new Error("[SkylightFAQ] JSON-LD entity count drifted from Accordion source array.");
  }
}

const skylightBlindsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" },
        { "@type": "ListItem", "position": 2, "name": "Blinds", "item": "https://tiptopblinds.com.au/products" },
        { "@type": "ListItem", "position": 3, "name": "Skylight Blinds Melbourne", "item": "https://tiptopblinds.com.au/products/blinds/skylight-blinds" }
      ]
    },
    {
      "@type": "Product",
      "name": "Skylight Blinds Melbourne",
      "alternateName": ["Skylight Roller Blinds", "Roof Window Blinds", "Motorised Skylight Blinds"],
      "description": "Custom motorised skylight blinds for roof windows and skylights. Blockout & translucent fabrics, Somfy motors, installed across Melbourne. Free measure & quote.",
      "brand": { "@type": "Brand", "name": "Tip Top Blinds" },
      "image": "https://tiptopblinds.com.au/og-image.jpg",
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "AUD",
        "lowPrice": "450",
        "highPrice": "1500",
        "offerCount": "3",
        "availability": "https://schema.org/InStock",
        "areaServed": MELBOURNE_SUBURBS.map((name) => ({ "@type": "City", name }))
      },
      "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" }
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://tiptopblinds.com.au/#localbusiness",
      "name": "Tip Top Blinds",
      "image": "https://tiptopblinds.com.au/og-image.jpg",
      "telephone": "+61395444999",
      "address": { "@type": "PostalAddress", "streetAddress": "46-50 Buckland Street", "addressLocality": "Clayton", "addressRegion": "VIC", "postalCode": "3168", "addressCountry": "AU" },
      "url": "https://tiptopblinds.com.au/products/blinds/skylight-blinds",
      "priceRange": "$$",
      "areaServed": MELBOURNE_SUBURBS.map((name) => ({ "@type": "City", name }))
    }
  ]
};

const SkylightBlindsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const TITLE = "Skylight Blinds Melbourne | Motorised Roof Window Blinds | Tip Top Blinds";
    const DESC = "Skylight blinds Melbourne — motorised blockout & translucent skylight blinds for roof windows. Somfy motors, factory-direct, installed across Melbourne. ★4.9 (150+ reviews).";
    document.title = TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', DESC);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', TITLE);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', DESC);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/blinds/skylight-blinds");
    return () => {
      document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne";
    };
  }, []);

  useEffect(() => {
    const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(skylightBlindsJsonLd); s.id = "skylight-jsonld"; document.head.appendChild(s);
    return () => { document.getElementById("skylight-jsonld")?.remove(); };
  }, []);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <Layout>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img src={skylightBlindsNew} alt="Premium motorised skylight blinds installed in a modern Melbourne home" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Skylight Blinds Melbourne
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BLOCK 1: ESSENTIAL SUN COVERAGE ── */}
      <AnimatedSection
        imageUrl={skylightBlinds}
        imagePosition="left"
        caption="Skylight Blinds • Melbourne Installation"
      >
        <span className="label-uppercase block mb-4">Total Sun Control</span>
        <h2 className="heading-section text-foreground mb-6">
          Essential Sun Coverage for <em className="italic">Skylights</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop's range of skylight blinds protect and insulate your home and commercial space from the heat and glare of the Australian sun.
        </p>
        <p className="text-body mb-6">
          We offer a state-of-the-art range of skylight blinds. Select translucent skylight blinds for everyday light filtering and UV protection, or fully blockout fabrics for complete protection from the sun. Tiptop skylight blinds are fully motorised providing the optimum thermal protection for these hard-to-reach areas.
        </p>
        <p className="text-body mb-6">
          With the press of a button you have full control over the amount of sun and light that enters your home — manufactured and installed direct from our Melbourne factory.
        </p>
        <SpecBox
          title="Skylight Blind Features"
          items={[
            "Translucent or fully blockout fabrics available",
            "Fully motorised operation for hard-to-reach skylights",
            "Sun-proof fabric resists warping in heat",
            "Thermal insulation for energy efficiency",
            "UV protection and glare reduction",
            "Somfy & Alpha motor options",
            "Smart home compatible (Alexa, Google Home)",
          ]}
        />
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: SUN CONTROL & DURABILITY ── */}
      <AnimatedSection
        imageUrl={sunControl}
        imagePosition="right"
        caption="Skylight Blinds • Melbourne Installation"
      >
        <span className="label-uppercase block mb-4">Built to Last</span>
        <h2 className="heading-section text-foreground mb-6">
          Skylight Blinds Allow for Total <em className="italic">Sun Control</em>
        </h2>
        <p className="text-body mb-6">
          Made with a sun-proof fabric, our exclusive range of skylight blinds will resist warping in the heat, ensuring the skylight blinds system lasts effectively over the long term.
        </p>
        <p className="text-body mb-6">
          Our skylight blinds allow for total sun control, and assist in insulating the building, while offering protection against glare and sun rays. Every blind is manufactured in our Clayton factory where we've been crafting premium window furnishings for over 70 years.
        </p>
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="text-center">
            <Sun className="w-8 h-8 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">Heat Resistant</p>
          </div>
          <div className="text-center">
            <Shield className="w-8 h-8 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">UV Protection</p>
          </div>
          <div className="text-center">
            <Zap className="w-8 h-8 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">Energy Efficient</p>
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 3: MOTORISATION ── */}
      <AnimatedSection
        imageUrl={rollerBlindsShowroom}
        imagePosition="right"
        caption="Skylight Blinds • Motorised Solutions"
      >
        <span className="label-uppercase block mb-4">Effortless Motorisation</span>
        <h2 className="heading-section text-foreground mb-6">
          Design and Motorisation Options <em className="italic">to Suit You</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop offers motorisation for skylight blinds, ensuring the hard-to-reach location presents no inconvenience. With a range of high-quality fabrics matched to complementary hardware for a sleek, contemporary finish, our range of premium skylight blinds are an impressive design statement.
        </p>
        <p className="text-body mb-6">
          We offer the latest Somfy or Alpha motors for the ultimate in affordable home automation. Light sensors and timers enable full control of the opening and closing of your skylight blinds to enhance your busy lifestyle.
        </p>
        <p className="text-body mb-6">
          Control your window furnishings through Alexa or Google Home from your smartphone or our range of easy-to-use remotes. At Tiptop, we make operating your skylight blinds from any location simple and affordable.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Explore Motorised Solutions
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 4: PERFECT FIT & FABRICS ── */}
      <DualImageSection
        image1={fabricLibrary}
        image2={interiorDesigners}
        imagePosition="left"
        caption="Skylight Blinds • Fabric Selection"
      >
        <span className="label-uppercase block mb-4">Expert Installation</span>
        <h2 className="heading-section text-foreground mb-6">
          Ensure a <em className="italic">Perfect Fit</em>
        </h2>
        <p className="text-body mb-6">
          Our team of experts will measure and install your skylight blinds to ensure the perfect fit every time. Whether you want to fit inside your window reveal or mount in a plaster pelmet to conceal a header, our technicians provide expert advice and an exact measure and fit.
        </p>
        <p className="text-body mb-6">
          You will be spoilt for choice with our large and luxurious selection of fabrics, tones, textures, hardware and finishes available to suit your needs. Choose from our wide selection of blockout, light filtering, sheer or sunscreen fabrics.
        </p>
        <p className="text-body mb-6">
          Our extensive range of fabrics and finishes are sourced from local and international suppliers, allowing you to customise your project. Our expert team is passionate about helping you select the right fabric to fit and function perfectly in your home.
        </p>
        <Button asChild variant="premium">
          <Link to="/showroom">
            Explore Our Fabric Range
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </DualImageSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection
        imageUrl={showroomHeroBanner}
        overlayText
      >
        <div className="max-w-2xl py-16">
          <span className="label-uppercase block mb-4 text-primary-foreground/70">Premium Design Experience</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Consult the Interior Design <em className="italic">Experts</em>
          </h2>
          <p className="text-lg text-primary-foreground/85 mb-6">
            Visit our Inspiration Showroom for an immersive design experience, where you can explore the latest trends, customisable options and allow our expert consultants to bring your vision to life.
          </p>
          <p className="text-lg text-primary-foreground/85 mb-8">
            Or get a complimentary in-home consultation from our leading designers and receive a free measure & quote with expert product advice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="brass" size="xl" onClick={openCalendly}>
                Book a Showroom Visit
                <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">
                Book a Home Consultation
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── TESTIMONIALS ── */}
      {testimonials.length > 0 && (
        <AnimatedSection className="bg-secondary">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-3">Client Stories</span>
            <h2 className="heading-section text-foreground">
              What Our Clients <em className="italic">Say</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
          </div>
        </AnimatedSection>
      )}

      {/* ── FAQ ── */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-3">Common Questions</span>
            <h2 className="heading-section text-foreground">
              Skylight Blinds <em className="italic">FAQ</em>
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {SKYLIGHT_FAQS.map((faq, i) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-left">
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  <span dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>

      {/* ── Price Guide ── */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-10">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Investment Guide</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Skylight blinds Melbourne — <span className="italic font-extralight">price guide</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Indicative supply-and-install pricing for custom motorised skylight blinds in Melbourne. Final price depends on skylight size, fabric, motor type and ceiling access.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { tier: "Translucent — Motorised", from: "$450", desc: "Light-filtering fabric with Somfy battery motor and remote. Reduces glare and UV while keeping a soft, diffused light. Ideal for living areas and stairwells." },
              { tier: "Blockout — Motorised", from: "$650", desc: "100% blockout coated fabric with Somfy hardwired motor. Full sun and heat block — perfect for bedrooms, media rooms and north-facing skylights." },
              { tier: "Smart Home Package", from: "$950", desc: "Premium motor with smartphone, Alexa & Google Home control, sun/timer automation and a flush-cassette pelmet for an architectural finish." },
            ].map((p) => (
              <div key={p.tier} className="bg-background rounded-sm border border-border/50 p-6 text-center">
                <p className="text-xs tracking-[0.25em] uppercase text-primary/60 mb-3">{p.tier}</p>
                <p className="text-3xl font-light text-primary mb-3">from <span className="italic">{p.from}</span></p>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Areas We Install ── */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl text-center">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Local Service</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight mb-6">
            Skylight blinds installed across <span className="italic font-extralight">Melbourne</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            From our Clayton factory and showroom we measure, manufacture and install custom motorised skylight blinds for homes across Melbourne — including:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {MELBOURNE_SUBURBS.map((s) => (
              <Link
                key={s}
                to={`/service-areas/${s.toLowerCase().replace(/\s+/g, "-")}`}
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
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section mb-4">
            Ready to Transform Your <em className="italic">Skylight?</em>
          </h2>
          <p className="text-lg text-primary-foreground/85 mb-8 max-w-2xl mx-auto">
            Get a free measure and quote from Melbourne's most trusted skylight blind specialists — over 70 years of craftsmanship, factory-direct to your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Free Quote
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
      </section>

      {/* JSON-LD FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What types of skylight blinds do you offer?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We offer translucent skylight blinds for everyday light filtering and UV protection, as well as fully blockout fabrics for complete sun protection. All our skylight blinds are fully motorised for effortless operation.",
                },
              },
              {
                "@type": "Question",
                name: "Are skylight blinds motorised?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, all our skylight blinds are fully motorised as standard. We use premium Somfy or Alpha motors, and they can be controlled via remote, smartphone, Alexa or Google Home.",
                },
              },
              {
                "@type": "Question",
                name: "Will skylight blinds help with heat and energy efficiency?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Our skylight blinds are made with sun-proof fabric that resists warping in heat and provides excellent thermal insulation, reducing energy costs.",
                },
              },
              {
                "@type": "Question",
                name: "Do you offer a measure and install service?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, we manage the entire process — measure, manufacture in our Melbourne factory, and install to ensure a perfect fit every time.",
                },
              },
              {
                "@type": "Question",
                name: "What warranty do you offer on skylight blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "All Tiptop skylight blinds come with a comprehensive 5-year warranty covering both the blind and the motorisation system.",
                },
              },
              {
                "@type": "Question",
                name: "What motorised options are available for skylight blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We offer Somfy battery-powered motors (no wiring, USB-C rechargeable every 12–18 months), Somfy hardwired 240V motors (silent, permanent power) and solar-powered motors with a small roof-mounted panel. All options support remote, wall switch, smartphone (Somfy TaHoma), Alexa, Google Home and Apple HomeKit, with sun and timer automation.",
                },
              },
              {
                "@type": "Question",
                name: "How long does installation take from measure to install?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Typically 3–5 weeks from free in-home measure to installation. Manufacturing takes 2–3 weeks in our Clayton factory. Installation is 30–60 minutes per skylight by our own technicians. Battery and solar motors install in a single visit; hardwired motors may require an electrician.",
                },
              },
              {
                "@type": "Question",
                name: "How do I measure my skylight for a blind?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We recommend a free professional measure. For an indicative quote, measure the inside of the skylight reveal at three points (top, middle, bottom for width; left, middle, right for height) and use the smallest measurement. Note the reveal depth (50mm minimum for inside fit), the skylight brand (Velux, Atlite, Skydome) and the angle of installation. Our installer verifies on-site before manufacture.",
                },
              },
            ],
          }),
        }}
      />
      <CalendlyDialog />
    </Layout>
  );
};

export default SkylightBlindsPage;
