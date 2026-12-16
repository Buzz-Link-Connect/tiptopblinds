import { responsivePublicImage } from "@/lib/publicImage";
import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Star, Truck, ChevronLeft, ChevronRight, HelpCircle, Download, Zap } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import SuburbLinksSection from "@/components/SuburbLinksSection";
import { MotorisedBlindsOfferPopup } from "@/components/LazyPopups";
import MelbourneSEOSection from "@/components/MelbourneSEOSection";
import RollerQuoteSection from "@/components/roller/RollerQuoteSection";
import SummerHeatSection from "@/components/roller/SummerHeatSection";
import RollerProjectsSection from "@/components/roller/RollerProjectsSection";
import { ROLLER_DESCRIPTION } from "@/lib/rollerSeo";
import RollerTypeProjects from "@/components/roller/RollerTypeProjects";
import MotorisedRollerBlindsOffer from "@/components/MotorisedRollerBlindsOffer";
import { SHOWROOM_HOURS, SHOWROOM_HOURS_INLINE, SHOWROOM_OPENING_HOURS_SPECIFICATION } from "@/data/showroomHours";

// Images successfully downloaded
import blockoutRollerBlinds from "@/assets/roller-blinds/blockout-roller-blinds-new.jpg";
import sunscreenRollerBlinds from "@/assets/roller-blinds/sunscreen-roller-blinds-new.jpg";
import motorisedRollerBlinds from "@/assets/roller-blinds/motorised-roller-blinds.jpg";
import blockoutBerwick from "@/assets/roller-blinds/blockout-roller-blinds-berwick.jpg";
import perfectDuoMobile from "@/assets/roller-blinds/perfect-duo-mobile.jpg";
import lightFilteringRollerBlinds from "@/assets/roller-blinds/light-filtering-roller-blinds.jpg";
import showroomRollerBlinds from "@/assets/roller-blinds/showroom-roller-blinds.jpg";
import doubleRollerBlinds from "@/assets/roller-blinds/double-roller-blinds-new.jpg";
import duoComboSheers from "@/assets/roller-blinds/duo-combo-sheers.jpg";
import elsternwickBlockoutRollerBlind from "@/assets/roller-blinds/elsternwick-blockout-roller-blind.webp.asset.json";

// Fallback images for large files that couldn't be downloaded
import heroBannerFallback from "@/assets/roller-blinds/hero-banner-new.jpg?responsive";
import heroMobile from "@/assets/roller-blinds/hero-mobile.jpg?responsive";
import showroomHero from "@/assets/showroom-hero.jpg";
import productRollerBlinds from "@/assets/products/roller-blinds.jpg";

// Premium animated section component with parallax (same as SheerCurtainsPage)
const AnimatedSection = ({
  children,
  className = "",
  imageUrl,
  mobileImageUrl,
  imagePosition = "right",
  overlayText = false,
  caption,
  afterImageContent,
}: {
  children: React.ReactNode;
  className?: string;
  imageUrl?: string;
  mobileImageUrl?: string;
  imagePosition?: "left" | "right";
  overlayText?: boolean;
  caption?: string;
  afterImageContent?: React.ReactNode;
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
          <img loading="lazy" decoding="async" {...responsivePublicImage(imageUrl, "100vw")} alt="" className="w-full h-full object-cover" />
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
              <motion.div
                className={`relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4] ${afterImageContent ? 'hidden lg:block' : ''}`}
                style={{ y }}
              >
                <motion.img
                  loading="lazy"
                  decoding="async"
                  {...responsivePublicImage(imageUrl)}
                  alt={contentImageAlt(imageUrl, "Roller blinds", caption)}
                  className="w-full h-full object-cover"
                  style={{ scale }}
                />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Roller Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0">
              {children}
              {/* Mobile only: image between text and afterImageContent */}
              {afterImageContent && (
                <motion.div
                  className="relative overflow-hidden rounded-none aspect-[4/3] my-8 -mx-6 lg:hidden"
                  style={{ y }}
                >
                  <motion.img
                    loading="lazy"
                  decoding="async"
                  {...responsivePublicImage(mobileImageUrl || imageUrl)}
                    alt={contentImageAlt(mobileImageUrl || imageUrl, "Roller blinds", caption)}
                    className="w-full h-full object-cover"
                    style={{ scale }}
                  />
                </motion.div>
              )}
              {afterImageContent}
            </div>
            {imagePosition === "right" && (
              <motion.div
                className={`relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4] ${afterImageContent ? 'hidden lg:block' : ''}`}
                style={{ y }}
              >
                {mobileImageUrl && !afterImageContent ? (
                  <>
                    <motion.img
                      loading="lazy"
                  decoding="async"
                  {...responsivePublicImage(mobileImageUrl)}
                      alt={contentImageAlt(mobileImageUrl, "Roller blinds", caption)}
                      className="w-full h-full object-cover lg:hidden"
                      style={{ scale }}
                    />
                    <motion.img
                      loading="lazy"
                  decoding="async"
                  {...responsivePublicImage(imageUrl)}
                      alt={contentImageAlt(imageUrl, "Roller blinds", caption)}
                      className="w-full h-full object-cover hidden lg:block"
                      style={{ scale }}
                    />
                  </>
                ) : (
                  <motion.img
                    loading="lazy"
                  decoding="async"
                  {...responsivePublicImage(imageUrl)}
                    alt={contentImageAlt(imageUrl, "Roller blinds", caption)}
                    className="w-full h-full object-cover"
                    style={{ scale }}
                  />
                )}
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Roller Blinds • Melbourne Project"}</p>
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

// Dual image section - two portrait images side by side with text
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
        <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Roller blinds")} className="w-full h-full object-cover" />
      </motion.div>
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-12" style={{ y: y2 }}>
        <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Roller blinds")} className="w-full h-full object-cover" />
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

// Video embed component
const VideoSection = ({ videoId, title, className = "" }: { videoId: string; title: string; className?: string }) => (
  <YouTubeEmbed videoId={videoId} title={title} className={className} />
);

// Trust indicator badge
const TrustBadge = ({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) => (
  <div className="flex items-center gap-2 text-primary-foreground/90">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

// Spec box component
const SpecBox = ({ title, items, downloadLabel, downloadUrl }: { title: string; items: string[]; downloadLabel?: string; downloadUrl?: string }) => (
  <div className="bg-secondary border border-border rounded-sm p-6 mb-8">
    <h3 className="font-semibold text-foreground mb-4 text-sm label-uppercase">{title}</h3>
    <ul className="space-y-2 mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <Check className="w-4 h-4 text-foreground flex-shrink-0 mt-0.5" />
          <span className="text-sm text-foreground/80">{item}</span>
        </li>
      ))}
    </ul>
    {downloadLabel && downloadUrl && (
      <a
        href={downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm text-foreground font-semibold hover:underline mt-2"
      >
        <Download className="w-4 h-4" />
        {downloadLabel}
      </a>
    )}
  </div>
);

const rollerVideos = [
  { videoId: "5ssLJo_aHks", title: "Roller Blinds Melbourne – Tiptop Blinds" },
  { videoId: "nrG70oNsKY0", title: "Motorised Roller Blinds in Action" },
  { videoId: "XjFUZlrOlqQ", title: "Blockout Roller Blinds Installation" },
];

const VideoCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {rollerVideos.map((video) => (
            <div key={video.videoId} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_48%] lg:flex-[0_0_31.5%]">
              <VideoSection videoId={video.videoId} title={video.title} />
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-md flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-30"
        disabled={!canScrollPrev}
        aria-label="Previous videos"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => emblaApi?.scrollNext()}
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-md flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-30"
        disabled={!canScrollNext}
        aria-label="Next videos"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

const MELBOURNE_SUBURBS = ["Hawthorn","Kew","Brighton","Toorak","Glen Waverley","Mount Eliza","Caulfield","Malvern","Camberwell","Balwyn","Hampton","Sandringham","Mentone","Beaumaris","Cheltenham","Bentleigh","Mordialloc","Highett"];

const rollerBlindsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" },
        { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://tiptopblinds.com.au/products" },
        { "@type": "ListItem", "position": 3, "name": "Roller Blinds Melbourne", "item": "https://tiptopblinds.com.au/products/blinds/roller-blinds" }
      ]
    },
    {
      "@type": "Product",
      "name": "Roller Blinds Melbourne",
      "alternateName": ["Holland Blinds Melbourne", "Custom Roller Blinds", "Blockout Roller Blinds"],
      "description": "Premium custom-made roller blinds in Melbourne. Blockout, sunscreen, light-filtering and motorised options. Manufactured in our Clayton factory and professionally installed across metropolitan Melbourne.",
      "brand": { "@type": "Brand", "name": "Tiptop Blinds" },
      "category": "Window Furnishings",
      "image": "https://tiptopblinds.com.au/og-image.jpg",
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "AUD",
        "lowPrice": "150",
        "highPrice": "800",
        "offerCount": "6",
        "availability": "https://schema.org/InStock",
        "areaServed": MELBOURNE_SUBURBS.map((name) => ({ "@type": "City", name }))
      }
    },
    {
      "@type": "LocalBusiness",
      "name": "Tiptop Blinds — Roller Blinds Melbourne",
      "image": "https://tiptopblinds.com.au/og-image.jpg",
      "url": "https://tiptopblinds.com.au/products/blinds/roller-blinds",
      "telephone": "+61395444999",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "46–50 Buckland Street",
        "addressLocality": "Clayton",
        "addressRegion": "VIC",
        "postalCode": "3168",
        "addressCountry": "AU"
      },
      "areaServed": MELBOURNE_SUBURBS.map((name) => ({ "@type": "City", name })),
      "openingHoursSpecification": SHOWROOM_OPENING_HOURS_SPECIFICATION
    }
  ]
};

const RollerBlindsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', ROLLER_DESCRIPTION);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Roller Blinds Melbourne | Custom Blockout & Sunscreen | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const description = metaDesc?.getAttribute('content');
    if (ogDesc && description) ogDesc.setAttribute('content', description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/blinds/roller-blinds");
    return () => {
    };
  }, []);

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

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(rollerBlindsJsonLd) }} />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          {/* Desktop hero */}
          <picture className="hidden md:block w-full h-full">
            {Object.entries(heroBannerFallback.sources).map(([type, srcSet]) => (
              <source key={type} type={`image/${type}`} sizes="100vw" srcSet={srcSet} />
            ))}
            {/* lazy + preload (see route head) so phones never fetch the desktop photo */}
            <img loading="lazy" decoding="async"
              src={heroBannerFallback.img.src}
              width={heroBannerFallback.img.w}
              height={heroBannerFallback.img.h}
              alt="Premium roller blinds in a modern Melbourne home with window seat"
              className="w-full h-full object-cover object-center"
              fetchPriority="high"
            />
          </picture>
          {/* Mobile hero - shows full image */}
          <picture className="block md:hidden w-full h-full">
            {Object.entries(heroMobile.sources).map(([type, srcSet]) => (
              <source key={type} type={`image/${type}`} sizes="100vw" srcSet={srcSet} />
            ))}
            <img loading="eager" decoding="async"
              src={heroMobile.img.src}
              width={heroMobile.img.w}
              height={heroMobile.img.h}
              alt="Sunscreen roller blind in a modern dining room"
              className="w-full h-full object-contain object-center"
              fetchPriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        <motion.div
          className="relative z-10 text-center"
          style={{ opacity: heroOpacity }}
        >
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase"
            initial={{ opacity: 0, letterSpacing: "0.35em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Roller Blinds Melbourne
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
            className="mt-8 flex flex-col items-center gap-4 px-6 sm:flex-row sm:justify-center"
          >
            <Button asChild size="xl" variant="secondary" className="order-first h-auto min-h-14 w-full max-w-sm whitespace-normal bg-background text-foreground shadow-large hover:bg-secondary sm:w-auto">
              <a href="#roller-quote">Get Roller Blind Pricing <ArrowRight aria-hidden="true" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-auto min-h-12 w-full max-w-sm whitespace-normal border-background/70 bg-transparent text-background hover:bg-background/10 hover:text-background sm:w-auto">
              <Link to="/contact">
                Book Consult
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      <MotorisedRollerBlindsOffer variant="banner" />
      <RollerQuoteSection />
      <SummerHeatSection />
      <RollerProjectsSection />
      <Button asChild size="lg" className="md:hidden fixed bottom-36 left-4 z-40 max-w-[calc(100%-7rem)] h-auto min-h-12 whitespace-normal shadow-large px-4 py-3 text-sm">
        <a href="#roller-quote">Get Roller Blind Pricing <ArrowRight aria-hidden="true" /></a>
      </Button>

      {/* ── VIDEO CAROUSEL ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">Roller Blind Installations</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* ── BLOCK 1: BLOCKOUT ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl="/images/blockout-melbourne.jpg"
        imagePosition="right"
        caption="Blockout Roller Blinds • Melbourne Project"
        afterImageContent={
          <>
            <SpecBox
              title="Factory-Direct Blockout Roller Blinds"
              items={[
                "Vibe by Shaw blockout fabric in 31 colours",
                "100% blockout polyester with acrylic coating",
                "Oval base rail: white, black or anodised",
                "Chain control: white, black or silver",
                "Upgrade to a double roller with sunscreen roller blind",
                "Up to 3m wide",
                "Motorisation available",
              ]}
              downloadLabel="Download Vibe by Shaw Fabric Spec Sheet"
              downloadUrl="/brochure.pdf"
            />
            <Button asChild variant="premium">
              <Link to="/contact">
                Book a Free Measure & Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </>
        }
      >
        <span className="label-uppercase block mb-4">Factory-Direct Quality</span>
        <h2 className="heading-section text-foreground mb-6">
          Blockout Roller Blinds – Premium Quality at <em className="italic">Factory-Direct Prices</em>
        </h2>
        <p className="text-body mb-6">
          At Tiptop Blinds, our factory-direct blockout roller blinds deliver superior quality at prices that beat DIY-style blind shops. Manufactured in our Clayton factory, where we've crafted beautiful window furnishings for over 70 years, we offer everything from builder-range fabrics to premium and designer ranges, giving you choices to suit any style or budget.
        </p>
        <p className="text-body mb-6">
          We manage the entire process for you — we measure, manufacture, and install — so your blinds fit perfectly and function flawlessly without any stress. For added versatility, a sunscreen roller blind can be paired with your blockout blind to create stylish dual roller blinds for daytime privacy and light control.
        </p>
        <p className="text-body mb-6">
          Whether you prefer chain-operated or fully motorised blinds, hardwired or battery-operated, Tiptop Blinds ensures your roller blinds are practical, elegant, and tailored to your home, combining professional results, convenience, and exceptional value in every installation.
        </p>
        <p className="text-body mb-6">Explore our <Link to="/products/blinds/sheer-roller-blinds" className="underline">sunscreen roller blinds</Link>.</p>
      </AnimatedSection>

      {/* ── BLOCK 2: SUNSCREEN ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl="/images/sunscreen-hawthorn.jpg"
        imagePosition="left"
        className="bg-secondary"
        caption="Sunscreen Roller Blinds • Hawthorn Project"
        afterImageContent={
          <>
            <SpecBox
              title="Factory Direct Sunscreen Roller Blinds"
              items={[
                "Classic Cool by Gracetech fabric in 17 colours",
                "Choose a mesh fabric with 5% or 10% openness",
                "Oval base rail: white, black or anodised",
                "Chain control: white, black or silver",
                "Upgrade to a double roller with blockout roller blind",
                "Up to 3m wide",
                "Motorisation available",
              ]}
            />
            <Button asChild variant="premiumOutline">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </>
        }
      >
        <span className="label-uppercase block mb-4">Daytime Privacy & Sun Diffusion</span>
        <h2 className="heading-section text-foreground mb-6">
          Sunscreen Roller Blinds – <em className="italic">Factory Priced for Melbourne Homes</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop Blinds offers a wide range of sunscreen, E-screen, screen, and sheer roller blinds, perfect for controlling light, reducing glare, and maintaining outward visibility in living areas, kitchens, and offices. Manufactured in our Clayton factory, our collection includes hundreds of fabrics, from our most popular Gracetech Classic Cool to premium and designer options, in a variety of colours, textures, and openness levels.
        </p>
        <p className="text-body mb-8">
          Sunscreen blinds can also be paired with blockout roller blinds to create dual roller blinds, providing flexible day-and-night control. Available chain-operated or fully motorised, hardwired or battery-operated, they offer effortless operation while complementing any interior style. Visit our Clayton showroom to explore the full fabric library and see our signature wrapped bottom rail, giving every sunscreen or sheer roller blind a polished, luxurious finish.
        </p>
      </AnimatedSection>

      {/* ── BLOCK 3: MOTORISED ROLLER BLINDS ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Smart Home Ready</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Motorised Roller Blinds – <em className="italic">Effortless Luxury and Energy Efficiency</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Experience the ease and luxury of motorised roller blinds, where a single press of a button raises or lowers your blinds seamlessly. Designed for convenience and modern living, they transform daily routines, allowing you to control light and privacy with absolute simplicity.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Motorised blinds also offer significant energy efficiency benefits. They can be programmed to adjust throughout the day, reducing heat in summer and retaining warmth in winter, helping lower energy consumption and bills.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8">
                All types of roller blinds can be fitted with hardwired or battery-operated motors, and existing blinds can be retrofitted with motors. A smart hub can also be added to connect your blinds to smart devices, allowing control via home automation systems, voice assistants, smartwatches, and smartphones.
              </p>
              <div className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-sm p-6 mb-8">
                <h3 className="font-semibold text-primary-foreground mb-4 text-sm label-uppercase">Motorisation Options</h3>
                <ul className="space-y-2 mb-4">
                  {[
                    "Somfy or Acmeda motors available",
                    "Battery motors from $120",
                    "Hardwired motors from $250",
                    "We organise the electrician for hardwired installs",
                    "Remote control operation",
                    "Control via your smart device",
                    "Retrofit motorisation for existing blinds",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-primary-foreground flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-primary-foreground/90">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://alfrescoblindsco.com.au/wp-content/uploads/2020/04/Download-Rollease-Acmeda-Automate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary-foreground font-semibold hover:underline mt-2"
                >
                  <Download className="w-4 h-4" />
                  Download Acmeda Automate Brochure
                </a>
              </div>
              <Button asChild variant="brass" size="lg">
                <Link to="/products/motorisation/motorised-roller-blinds">
                  Learn About Motorisation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div>
              <img {...responsivePublicImage("/images/motorised-mounteliza.jpg")} decoding="async" alt="Motorised Roller Blinds Melbourne – Mount Eliza Project" className="w-full rounded-sm object-contain" loading="lazy" />
              <div className="flex items-center justify-center gap-8 mt-6 text-primary-foreground/80">
                <div className="text-center">
                  <p className="text-3xl font-serif font-medium text-accent">15,000+</p>
                  <p className="text-sm">Happy Customers</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-serif font-medium text-accent">70+</p>
                  <p className="text-sm">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-serif font-medium text-accent">5</p>
                  <p className="text-sm">Year Warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOCK 4: DOUBLE ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl={doubleRollerBlinds}
        imagePosition="right"
        caption="Double roller blinds in Linesque and Classic Cool with wrapped base rails in Elsternwick"
        afterImageContent={
          <>
            <SpecBox
              title="Double Roller Blind Features"
              items={[
                "Sunscreen + blockout for day and night privacy",
                "Two bracket options for best fit",
                "Builder's range or designer fabrics",
                "Motorise one or both blinds",
              ]}
            />
            <Button asChild variant="premium">
              <Link to="/products/blinds/double-roller-blinds">
                Explore Double Roller Options
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </>
        }
      >
        <span className="label-uppercase block mb-4">Day & Night Dual Functionality</span>
        <h2 className="heading-section text-foreground mb-6">
          Double Roller Blinds – <em className="italic">Dual Functionality for Day & Night</em>
        </h2>
        <p className="text-body mb-6">
          Our blockout roller blinds are often paired with sunscreen blinds to create double roller blinds, offering the perfect combination of daytime light filtering and privacy, plus nighttime blockout. The unique bracket system allows both blinds to be installed on the same bracket for seamless operation.
        </p>
        <p className="text-body mb-8">
          Tiptop Blinds offers hundreds of fabric options, from wipeable PVC and vinyl for bathrooms and wet areas to textured and woven fabrics in whites, neutrals, and earthy tones. Our flagship wrapped bottom rail wraps the fabric around the rail for a neat, sophisticated finish — view this craftsmanship on a factory tour at our Clayton showroom. For added convenience, double roller blinds can also be motorised.
        </p>
      </AnimatedSection>

      {/* ── SECOND VIDEO SECTION ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">More Inspiration</span>
            <h2 className="heading-subsection text-foreground">Roller Blind Projects & Ideas</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 max-w-md md:max-w-6xl mx-auto">
            <VideoSection videoId="ZYUJxLZXvsY" title="Roller Blinds Inspiration" />
            <VideoSection videoId="UPbTRp3fVPQ" title="Roller Blinds Project Showcase" />
            <VideoSection videoId="d6d9kAAlXU4" title="Roller Blinds Before & After" />
          </div>
        </div>
      </section>

      {/* ── BLOCK 5: DESIGNER BLOCKOUT FABRICS ── */}
      <AnimatedSection
        imageUrl={elsternwickBlockoutRollerBlind.url}
        imagePosition="left"
        caption="Blockout Roller Blinds • Elsternwick Project"
        afterImageContent={
          <>
            <SpecBox
              title="Designer Blockout Collection"
              items={[
                "Designer fabrics with upholstery-style textures",
                "On-trend colours: whites to match popular wall paints, neutrals & greys",
                "Fabric-wrapped base rail for a seamless look",
                "Motorisation to eliminate visible chains",
                "The bestseller – Linesque by Shaw",
              ]}
              downloadLabel="Download Linesque by Shaw Spec Sheet"
              downloadUrl="/brochure.pdf"
            />
            <Button asChild variant="premiumOutline">
              <Link to="/contact">
                Book a Free Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </>
        }
      >
        <span className="label-uppercase block mb-4">Elevated Interiors</span>
        <h2 className="heading-section text-foreground mb-6">
          Blockout Roller Blinds That Complement Your <em className="italic">Interior Design</em>
        </h2>
        <p className="text-body mb-6">
          Choosing the right blockout roller blind fabric and colour is essential for creating a cohesive, elevated interior. At Tiptop Blinds, our selection ranges from builder-range fabrics to premium and designer blockout fabrics, giving you endless options to blend with or contrast your walls, joinery, flooring, and furniture.
        </p>
        <p className="text-body mb-6">
          Textured whites and off-whites remain popular for blending seamlessly with common paint shades, while coordinating blinds alongside tiles or joinery in kitchens, bathrooms, and living areas ensures a polished, sophisticated finish. In bedrooms, patterned designer blockout fabrics can complement carpets and soft furnishings, adding personality without compromising functionality.
        </p>
        <p className="text-body mb-6">
          Textures also play a key role: smooth fabrics suit a minimalist, modern aesthetic, while woven or tactile fabrics introduce warmth and depth, allowing your blockout roller blinds to enhance the style and atmosphere of any room.
        </p>
      </AnimatedSection>

      {/* ── BLOCK 6: DESIGNER SUNSCREEN ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl={sunscreenRollerBlinds}
        imagePosition="right"
        className="bg-secondary"
        caption="Sunscreen roller blind in Husk with black base rail for Soft Loud Architects in Alphington"
      >
        <span className="label-uppercase block mb-4">Premium Style</span>
        <h2 className="heading-section text-foreground mb-6">
          Designer Sunscreen Roller Blinds – <em className="italic">Daytime Privacy with Style</em>
        </h2>
        <p className="text-body mb-6">
          Choosing a premium or designer fabric for your sunscreen or sheer roller blind elevates the look and feel of any interior. Any fabric that is see-through, allowing clear outward views while providing daytime privacy, is considered a sunscreen or sheer roller blind fabric. These blinds diffuse light, reduce glare, and repel some heat, making them perfect for living areas, kitchens, or offices.
        </p>
        <p className="text-body mb-8">
          Upgrading to fabrics from our premium and designer ranges enhances the aesthetic, whether the material resembles textured linen for an organic, natural look or a delicate sheer upholstery for a soft, luxurious finish. Blinds can be motorised for effortless operation and finished with our flagship wrapped bottom rail for a refined, polished appearance.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Explore Designer Fabrics
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 7: LIGHT-FILTERING ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl="/images/lightfiltering-melbourne.jpg"
        imagePosition="left"
        caption="Light-Filtering Roller Blinds • Melbourne Project"
      >
        <span className="label-uppercase block mb-4">The Middle Ground</span>
        <h2 className="heading-section text-foreground mb-6">
          Light-Filtering Roller Blinds – <em className="italic">Translucent Style and Privacy</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop Blinds offers a wide selection of light-filtering roller blinds, also known as translucent roller blinds, providing the perfect balance between blockout blinds and sunscreen or sheer blinds. These fabrics allow natural light to fill a room without darkening it, while maintaining daytime privacy.
        </p>
        <p className="text-body mb-6">
          Unlike sunscreen blinds, translucent fabrics obscure views completely — you can tell whether it's light or dark outside, but shapes and details remain hidden, similar to frosted glass. Light-filtering roller blinds offer some privacy at night, with only faint shadows visible from outside when interior lights are on.
        </p>
        <p className="text-body mb-8">
          Ideal for bathrooms, west-facing windows, or spaces where strong sunlight needs to be controlled without creating full darkness, they are also perfect for offices and commercial environments where moderate privacy is desired. At Tiptop Blinds, our hundreds of fabrics, textures, colours, and designs allow you to customise your translucent roller blinds to perfectly suit your interiors.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">
            View Fabric Options
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection imageUrl={showroomRollerBlinds} overlayText={true}>
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            See Our Roller Blind Display at the Clayton Showroom
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            The showroom's roller blind display showcases the latest collection of blockout, sunscreen, and light-filtering fabrics, all finished with our flagship fabric-wrapped base rail. Visitors can explore thousands of fabrics, experiencing textures, colours, and transparency levels firsthand to find the perfect blinds for any interior.
          </p>
          <div className="mb-8 flex items-start gap-3 text-sm text-primary-foreground/80">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="mb-2 font-medium text-primary-foreground">Showroom hours</p>
              {SHOWROOM_HOURS.map((hours) => (
                <p key={hours.label}>{hours.label}: {hours.display}</p>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button variant="brass" size="lg" onClick={openCalendly}>
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 8: THE PERFECT DUO ── */}
      <AnimatedSection
        imageUrl={blockoutBerwick}
        mobileImageUrl={perfectDuoMobile}
        imagePosition="right"
        caption="Blockout roller blind in Duo Block with wrapped base with s-fold sheer curtains"
      >
        <span className="label-uppercase block mb-4">Melbourne's Best-Selling Combo</span>
        <h2 className="heading-section text-foreground mb-6">
          The Perfect Duo – Blockout Roller Blinds and <em className="italic">S-Fold Sheer Curtains</em>
        </h2>
        <p className="text-body mb-6">
          Elevate your Melbourne home with our best-selling combination of blockout roller blinds and S-fold sheer curtains, balancing practicality and luxury. The layered design softens interiors, filters natural light, and adds elegance, while blockout roller blinds provide complete privacy and light control for restful nights.
        </p>
        <p className="text-body mb-6">
          Installed wall-to-wall and floor-to-ceiling, sheer curtains create a sense of height and space, while roller blinds fit neatly in the reveal or on the architrave for a clean, minimalist finish. Choose from hundreds of fabrics, including premium and designer ranges, with textures, colours, and patterns that complement your sheers or coordinate with walls.
        </p>
        <p className="text-body mb-8">
          Motorisation adds effortless convenience, with hardwired or battery-operated systems controllable via smart devices. This combination also enhances insulation, keeping rooms comfortable through Melbourne's summers and winters.
        </p>
        <Button asChild variant="premium">
          <Link to="/products/curtains/sheer-curtains">
            View Sheer Curtains
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── TESTIMONIALS ── */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Customer Reviews</span>
            <h2 className="heading-section text-foreground mb-4">What Our Customers Say</h2>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <p className="text-muted-foreground"><a href="https://share.google/nThiDm4lLxlinNIVT" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Based on 262 Google reviews</a></p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ SECTION ── */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="label-uppercase block mb-3">Got Questions?</span>
            <h2 className="text-3xl md:text-4xl font-light text-foreground">
              Frequently Asked <em className="font-serif">Questions</em>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="faq-1">
                <AccordionTrigger className="text-left text-base">What is the difference between blockout and sunscreen roller blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Blockout roller blinds use a coated fabric that completely blocks all light, providing full privacy and darkness — ideal for bedrooms and media rooms. Sunscreen roller blinds use an open-weave mesh fabric that reduces glare and heat while maintaining outward visibility during the day. For maximum flexibility, many customers pair both as double roller blinds.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-left text-base">How much do motorised roller blinds cost?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Battery-operated motors start from $120 per blind and are rechargeable every few months using a USB cable. Hardwired motors start from $250 per blind and are professionally installed by an electrician — which we organise for you. Existing roller blinds can also be retrofitted with motors, so you don't need to replace your current blinds to enjoy motorisation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-left text-base">Can I get roller blinds for very wide windows?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — our roller blinds are available up to 3 metres wide in a single blind. For windows wider than 3 metres, we install multiple blinds side by side, joined with a centre bracket for a seamless appearance. All blinds are custom-measured and made to fit your exact window dimensions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-left text-base">What is a double roller blind?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  A double roller blind combines two roller blinds on the same bracket — typically a blockout blind and a sunscreen blind on the same window. During the day, you use the sunscreen blind to filter light and maintain views. At night, the blockout blind provides full privacy and darkness. It's Melbourne's most popular window furnishing combination.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger className="text-left text-base">How do I clean and maintain my roller blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Most roller blind fabrics can be spot-cleaned with a mild detergent and damp cloth. Avoid soaking the fabric or submerging it in water, as this can damage the fabric coating and deform the blind. For dust, a light vacuum with a soft brush attachment works well. Our team provides full care instructions at the time of installation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger className="text-left text-base">Can roller blinds be fitted inside the window reveal?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — roller blinds can be installed inside the window reveal (called a "recess fit") or on the wall/ceiling outside the window (called a "face fit"). Recess fitting gives a clean, minimal look and is popular in modern homes. Face fitting is ideal when you want maximum coverage and light blockout. We recommend the best option based on your window type during the measure and quote.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-7">
                <AccordionTrigger className="text-left text-base">Do you manufacture roller blinds in Melbourne?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — all our roller blinds are manufactured in our Clayton factory, which has been producing high-quality window furnishings for over 70 years. Manufacturing locally means faster turnaround times, better quality control, and the ability to produce custom sizes that off-the-shelf blinds simply can't match. We also offer factory tours from our Clayton showroom.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* ── JSON-LD FAQ SCHEMA ── */}
      <script suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is the difference between blockout and sunscreen roller blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Blockout roller blinds use a coated fabric that completely blocks all light, providing full privacy and darkness — ideal for bedrooms and media rooms. Sunscreen roller blinds use an open-weave mesh fabric that reduces glare and heat while maintaining outward visibility during the day.",
                },
              },
              {
                "@type": "Question",
                name: "How much do motorised roller blinds cost?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Battery-operated motors start from $120 per blind and hardwired motors start from $250 per blind. Existing roller blinds can also be retrofitted with motors.",
                },
              },
              {
                "@type": "Question",
                name: "Do you manufacture roller blinds in Melbourne?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes — all our roller blinds are manufactured in our Clayton factory, which has been producing high-quality window furnishings for over 70 years.",
                },
              },
            ],
          }),
        }}
      />

      {/* ── Price Guide ── */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-10">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Investment Guide</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Roller blinds Melbourne — <span className="italic font-extralight">price guide</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Indicative supply-and-install pricing for custom roller blinds in Melbourne. Final price depends on size, fabric, control type and site access.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { tier: "Sunscreen — Manual", from: "$150", desc: "Open-weave sunscreen fabric with chain control. Reduces glare and heat while keeping the view. Ideal for living areas." },
              { tier: "Blockout — Manual", from: "$220", desc: "100% blockout coated fabric for full privacy and darkness. Perfect for bedrooms, media rooms and nurseries." },
              { tier: "Motorised — Smart Home", from: "$450", desc: "Somfy battery or hardwired motor with remote and app control. Optional sun and timer automation." },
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
            Roller blinds installed across <span className="italic font-extralight">Melbourne</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            From our Clayton factory and showroom we measure, manufacture and install custom roller blinds for homes across Melbourne — including:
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

      <RollerTypeProjects pagePath="/products/blinds/roller-blinds" heading="Roller blind case studies across Melbourne" />

      {/* ── FINAL CTA ── */}
      <div className="container mx-auto px-6 lg:px-8 pb-8"><p className="text-body"><Link to="/blog/best-blinds-for-kitchen-splashback-windows-melbourne" className="underline">Best Blinds for Kitchen Splashback Windows in Melbourne</Link></p></div>
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-uppercase block mb-4 text-accent">Ready to Get Started?</span>
            <h2 className="heading-section text-primary-foreground mb-6 max-w-2xl mx-auto">
              Book Your Free Measure & Quote Today
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Our experts will visit your home, measure every window, and guide you through hundreds of fabric options — at no cost.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="brass" size="xl">
                <Link to="/contact">
                  Book Free Measure & Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <a href="https://go.tiptopblinds.co/request-a-call-back" target="_blank" rel="noopener noreferrer">
                  Request a Call Back
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      <MelbourneSEOSection
        keyword="Roller Blinds Melbourne"
        heading="Melbourne's factory-direct roller blinds — made locally, fitted by our own team"
        pagePath="/products/blinds/roller-blinds"
        tldr="Roller blinds in Melbourne typically run $150–$450 per window installed, depending on fabric (blockout, sunscreen, or light-filtering) and whether you choose motorisation. Tip Top Blinds makes them in our Clayton factory, measures and fits in-house, and backs every blind with a 5-year warranty — usually delivered within 2–4 weeks."
        takeaways={[
          "Factory-direct pricing: typically 20–30% below retail chains because we cut out the middleman",
          "Three core fabric types: blockout for bedrooms, sunscreen for living areas with views, light-filtering for soft daylight",
          "Motorisation adds approximately $200–$350 per blind and works with Somfy, hardwired, or rechargeable battery",
          "Free in-home measure across all Melbourne suburbs — from Brighton and Toorak to Berwick and Werribee",
          "Lead time 2–4 weeks from measure to install; rush jobs available for property settlements",
          "5-year warranty on fabric, mechanism, and workmanship",
        ]}
        comparison={{
          heading: "Tip Top Blinds vs. typical Melbourne roller blind supplier",
          rows: [
            { feature: "Manufacturing", tiptop: "Made in our Clayton factory", generic: "Imported or outsourced" },
            { feature: "Installer", tiptop: "Our own employees (not subcontractors)", generic: "Subcontracted installers" },
            { feature: "Warranty", tiptop: "5 years on fabric & mechanism", generic: "1–2 years typical" },
            { feature: "Lead time", tiptop: "2–4 weeks", generic: "4–8 weeks" },
            { feature: "Pricing model", tiptop: "Factory-direct, transparent", generic: "Retail markup" },
            { feature: "Showroom", tiptop: "Clayton showroom open 6 days", generic: "By appointment only" },
          ],
        }}
        faqs={[
          { question: "How much do roller blinds cost in Melbourne?", answer: "Most Melbourne homes pay $150 to $450 per window installed. Blockout roller blinds for bedrooms typically sit around $180–$280, sunscreen roller blinds for living rooms $200–$350, and motorised versions add roughly $200–$350 per blind. Tip Top Blinds prices factory-direct, so an average 4-bedroom home in suburbs like Glen Waverley or Doncaster usually quotes between $3,500 and $9,000 fully installed." },
          { question: "What is the best fabric for Melbourne's climate?", answer: "Sunscreen fabrics in the 3–5% openness range are ideal for Melbourne living rooms — they reject heat in summer without killing the view, and still let warmth through in winter. North and west-facing rooms benefit from a lower openness (3%) to control glare; south-facing rooms can use 5% for more light." },
          { question: "How long do roller blinds take to install in Melbourne?", answer: "From the free in-home measure to install is usually 2–4 weeks. Because we manufacture in our Clayton factory rather than importing, we can rush settlement jobs in under 10 working days when needed." },
          { question: "Do you service my Melbourne suburb?", answer: "Yes — we service all of metropolitan Melbourne and the Mornington Peninsula, including Brighton, Toorak, Kew, Camberwell, Glen Waverley, Doncaster, Berwick, Werribee, Point Cook, Mentone, and Frankston. Free in-home measure across the entire metro area." },
          { question: "Can roller blinds be motorised?", answer: "Yes. We install Somfy hardwired and rechargeable battery motors that work with smartphone apps, Alexa, and Google Home. Battery motors avoid the need for an electrician and recharge once every 6–12 months depending on use." },
          { question: "Where can I see roller blinds before buying?", answer: `Visit our Clayton showroom at 46–50 Buckland Street — ${SHOWROOM_HOURS_INLINE}. You can touch every fabric, see motorisation demos, and get instant pricing.` },
        ]}
      />
      <SuburbLinksSection productSlug="roller-blinds" productName="Roller Blinds" />
      <CalendlyDialog />
      <MotorisedBlindsOfferPopup triggerDelay={3000} />
    </Layout>
  );
};

export default RollerBlindsPage;
