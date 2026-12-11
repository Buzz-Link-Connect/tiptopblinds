import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, Play, MapPin, Clock, Award, Shield, Star, Truck, Upload, ChevronLeft, ChevronRight, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { useSubmitPlans } from "@/hooks/useSubmitPlans";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import SuburbLinksSection from "@/components/SuburbLinksSection";
import RecentProjects from "@/components/RecentProjects";
import heroBanner from "@/assets/sheer-curtains/hero-banner.jpg?responsive";
import sheerCurtainsWhite from "@/assets/sheer-curtains-white.png";
import showroomHero from "@/assets/showroom-hero.jpg";
import linenSheers from "@/assets/linen-sheers.jpeg";
import linenBlendSheers from "@/assets/linen-blend-sheers.jpg";

// New block images
import sfoldErcildoune from "@/assets/sheer-curtains/sfold-ercildoune.jpg";
import linenAlbertPark from "@/assets/sheer-curtains/linen-albert-park.jpg";
import linenImg2735 from "@/assets/sheer-curtains/linen-img2735.jpg";
import linenBlend1 from "@/assets/sheer-curtains/linen-blend-1.jpg";
import linenBlend2 from "@/assets/sheer-curtains/linen-blend-2.jpg";
import linenLookMolesworth from "@/assets/sheer-curtains/linen-look-molesworth.jpg";
import headingSfold from "@/assets/sheer-curtains/heading-sfold.jpg";
import headingPencil from "@/assets/sheer-curtains/heading-pencil.jpg";
import hemLiberty from "@/assets/sheer-curtains/hem-liberty.jpg";
import doubleCurtains1 from "@/assets/sheer-curtains/double-curtains-1.jpg";
import blockoutRoller2 from "@/assets/sheer-curtains/blockout-roller-2.jpg";
import decorativeRods2 from "@/assets/sheer-curtains/decorative-rods-2.jpg";
import blockoutCurtains1 from "@/assets/sheer-curtains/blockout-curtains-1.jpg";
import blockoutCurtains2 from "@/assets/sheer-curtains/blockout-curtains-2.jpg";
import curvedTrack2 from "@/assets/sheer-curtains/curved-track-2.jpg";
import bayWindow1 from "@/assets/sheer-curtains/bay-window-1.jpg";
import recessedPelmet1 from "@/assets/sheer-curtains/recessed-pelmet-1.jpg";
import recessedPelmet2 from "@/assets/sheer-curtains/recessed-pelmet-2.jpg";
import recessedPelmet3 from "@/assets/sheer-curtains/recessed-pelmet-3.jpg";
import bathroomSheers2 from "@/assets/sheer-curtains/bathroom-sheers-2.jpg";
import commercialSheers from "@/assets/sheer-curtains/commercial-sheers.jpg";
import blackTrack1 from "@/assets/sheer-curtains/black-track-1.jpg";
import blackTrack2 from "@/assets/sheer-curtains/black-track-2.jpg";
import voidCurtains1 from "@/assets/sheer-curtains/void-curtains-1.jpg";
import voidCurtains2 from "@/assets/sheer-curtains/void-curtains-2.jpg";

// Premium animated section component with parallax
const AnimatedSection = ({ 
  children, 
  className = "",
  imageUrl,
  imagePosition = "right",
  overlayText = false,
  caption,
  imageClassName = "",
  imageBackground = false,
}: { 
  children: React.ReactNode; 
  className?: string;
  imageUrl?: string;
  imagePosition?: "left" | "right";
  overlayText?: boolean;
  caption?: string;
  imageClassName?: string;
  imageBackground?: boolean;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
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
        <motion.div 
          className="absolute inset-0"
          style={{ scale }}
        >
          <img loading="lazy" decoding="async" 
            src={imageUrl} 
            alt="" 
            className="w-full h-full object-cover"
          />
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
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${imagePosition === "left" ? "lg:flex-row-reverse" : ""}`}>
            {imagePosition === "left" && (
              imageBackground ? (
                <motion.div 
                  className="bg-secondary rounded-md shadow-medium p-3 md:p-4 aspect-[4/3] lg:aspect-[3/4] lg:min-h-[500px]"
                  style={{ y }}
                >
                  <div className="relative overflow-hidden rounded-sm w-full h-full">
                    <motion.img 
                      src={imageUrl} 
                      alt={contentImageAlt(imageUrl, "Sheer curtains", caption)} 
                      className={`absolute inset-0 w-full h-full object-cover ${imageClassName}`}
                      style={{ scale }}
                    />
                  </div>
                  {caption && (
                    <p className="text-xs text-muted-foreground mt-2 text-center">{caption}</p>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4] lg:min-h-[500px]"
                  style={{ y }}
                >
                  <motion.img 
                    src={imageUrl} 
                    alt={contentImageAlt(imageUrl, "Sheer curtains", caption)} 
                    className={`absolute inset-0 w-full h-full object-cover ${imageClassName}`}
                    style={{ scale }}
                  />
                  <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground">{caption || "Sheer Curtains • Melbourne Project"}</p>
                  </div>
                </motion.div>
              )
            )}
            <div className="px-6 lg:px-0">
              {children}
            </div>
            {imagePosition === "right" && (
              imageBackground ? (
                <motion.div 
                  className="bg-secondary rounded-md shadow-medium p-3 md:p-4 aspect-[4/3] lg:aspect-[3/4] lg:min-h-[500px]"
                  style={{ y }}
                >
                  <div className="relative overflow-hidden rounded-sm w-full h-full">
                    <motion.img 
                      src={imageUrl} 
                      alt={contentImageAlt(imageUrl, "Sheer curtains", caption)} 
                      className={`absolute inset-0 w-full h-full object-cover ${imageClassName}`}
                      style={{ scale }}
                    />
                  </div>
                  {caption && (
                    <p className="text-xs text-muted-foreground mt-2 text-center">{caption}</p>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4] lg:min-h-[500px]"
                  style={{ y }}
                >
                  <motion.img 
                    src={imageUrl} 
                    alt={contentImageAlt(imageUrl, "Sheer curtains", caption)} 
                    className={`absolute inset-0 w-full h-full object-cover ${imageClassName}`}
                    style={{ scale }}
                  />
                  <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground">{caption || "Sheer Curtains • Melbourne Project"}</p>
                  </div>
                </motion.div>
              )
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
      <div className="container mx-auto px-6 lg:px-8">
        {children}
      </div>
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
  caption1,
  caption2,
  className = "",
  imageBackground = false,
}: {
  children: React.ReactNode;
  image1: string;
  image2: string;
  imagePosition?: "left" | "right";
  caption?: string;
  caption1?: string;
  caption2?: string;
  className?: string;
  imageBackground?: boolean;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const renderImages = () => (
    <div className="grid grid-cols-2 gap-4">
      {imageBackground ? (
        <>
          <motion.div className="bg-foreground/20 rounded-md shadow-md p-2 md:p-3 aspect-[3/4]" style={{ y: y1 }}>
            <div className="relative overflow-hidden rounded-sm w-full h-full">
              <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Sheer curtains")} className="w-full h-full object-cover" />
              {caption1 && (
                <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm hidden md:block">
                  <p className="text-xs text-muted-foreground">{caption1}</p>
                </div>
              )}
            </div>
          </motion.div>
          <motion.div className="bg-foreground/20 rounded-md shadow-md p-2 md:p-3 aspect-[3/4]" style={{ y: y2 }}>
            <div className="relative overflow-hidden rounded-sm w-full h-full">
              <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Sheer curtains")} className="w-full h-full object-cover" />
              {(caption2 || caption) && (
                <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm hidden md:block">
                  <p className="text-xs text-muted-foreground">{caption2 || caption}</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      ) : (
        <>
          <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y: y1 }}>
            <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Sheer curtains")} className="w-full h-full object-cover" />
            {caption1 && (
              <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm hidden md:block">
                <p className="text-xs text-muted-foreground">{caption1}</p>
              </div>
            )}
          </motion.div>
          <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y: y2 }}>
            <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Sheer curtains")} className="w-full h-full object-cover" />
            {(caption2 || caption) && (
              <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm hidden md:block">
                <p className="text-xs text-muted-foreground">{caption2 || caption}</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </div>
  );

  return (
    <motion.section
      ref={ref}
      className={`section-padding overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
          {imagePosition === "left" && renderImages()}
          <div>{children}</div>
          {imagePosition === "right" && renderImages()}
        </div>
      </div>
    </motion.section>
  );
};

// Crossfade section - single horizontal image that alternates between two images
const LinenCrossfadeSection = ({
  children,
  image1,
  image2,
  caption,
}: {
  children: React.ReactNode;
  image1: string;
  image2: string;
  caption?: string;
}) => {
  const [showFirst, setShowFirst] = useState(true);
  const ref = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowFirst((prev) => !prev);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      ref={ref}
      className="section-padding overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>{children}</div>
          <div className="relative w-full aspect-[16/10] rounded-sm overflow-hidden">
            <img loading="lazy" decoding="async"
              src={image1}
              alt="Linen sheer curtains installation"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${showFirst ? 'opacity-100' : 'opacity-0'}`}
            />
            <img loading="lazy" decoding="async"
              src={image2}
              alt="Linen sheer curtains detail"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${showFirst ? 'opacity-0' : 'opacity-100'}`}
            />
            {caption && (
              <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm">
                <p className="text-xs text-muted-foreground">{caption}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
};


const VideoSection = ({ 
  videoId, title, className = "" 
}: { videoId: string; title: string; className?: string }) => (
  <YouTubeEmbed videoId={videoId} title={title} className={className} />
);

// Trust indicator badge
const TrustBadge = ({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) => (
  <div className="flex items-center gap-2 text-primary-foreground/90">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

const videos = [
  { videoId: "uyq1jJS0vvU", title: "Transform Your Space with Beautiful Curtains" },
  { videoId: "ioBiDX8-PDw", title: "Stunning Curtains for Every Room" },
  { videoId: "fQRKdxWM33Q", title: "Curtain Styles to Suit Every Room" },
  { videoId: "rVfy5gXgwIA", title: "Beautiful Curtains for Every Home" },
  { videoId: "VVGVinom1B8", title: "As Seen On The Block" },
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
    <div className="relative max-w-7xl mx-auto">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 md:gap-6">
          {videos.map((video) => (
            <div key={video.videoId} className="flex-[0_0_92%] min-w-0 sm:flex-[0_0_70%] md:flex-[0_0_48%]">
              <VideoSection videoId={video.videoId} title={video.title} />
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-md flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-30"
        disabled={!canScrollPrev}
        aria-label="Previous videos"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => emblaApi?.scrollNext()}
        className="absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-md flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-30"
        disabled={!canScrollNext}
        aria-label="Next videos"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

const sheerCurtainsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" },
        { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://tiptopblinds.com.au/products" },
        { "@type": "ListItem", "position": 3, "name": "Sheer Curtains", "item": "https://tiptopblinds.com.au/products/curtains/sheer-curtains" }
      ]
    },
    {
      "@type": "Product",
      "name": "Sheer Curtains Melbourne",
      "description": "Luxury sheer curtains in S-Fold and pencil pleat styles. Premium linen and voile fabrics, custom made and professionally installed across Melbourne.",
      "brand": { "@type": "Brand", "name": "Tiptop Blinds" },
      "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "200", "highPrice": "1200", "offerCount": "5" }
    }
  ]
};

const SheerCurtainsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const { openPlans, SubmitPlansDialog } = useSubmitPlans();
  const testimonials = getFeaturedTestimonials("curtains");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Elegant sheer curtains for Melbourne homes. S-fold, pencil pleat & linen options. Custom made & professionally installed. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Sheer Curtains Melbourne | S-Fold & Pencil Pleat | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Elegant sheer curtains for Melbourne homes. S-fold, pencil pleat & linen options. Custom made & professionally installed. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/curtains/sheer-curtains");
    return () => {
    };
  }, []);

  useEffect(() => {
    
    return () => {  };
  }, []);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sheerCurtainsJsonLd) }} />
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          <picture className="block w-full h-full">
            {Object.entries(heroBanner.sources).map(([type, srcSet]) => (
              <source key={type} type={`image/${type}`} sizes="100vw" srcSet={srcSet} />
            ))}
            <img loading="eager" decoding="async"
              src={heroBanner.img.src}
              width={heroBanner.img.w}
              height={heroBanner.img.h}
              alt="Elegant sheer curtains in a modern Australian home"
              className="w-full h-full object-cover"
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
            Sheer Curtains
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
            className="mt-8"
          >
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">
                Book Consult
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── VIDEO CAROUSEL ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">Sheer Curtain Installations</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* ── BLOCK 1: S-FOLD SHEER CURTAINS ── */}
      <AnimatedSection
        imageUrl={sfoldErcildoune}
        imagePosition="right"
        caption="S-Fold Sheer Curtains • Ercildoune Project"
      >
        <span className="label-uppercase block mb-4">Most Popular Style</span>
        <h2 className="heading-section text-foreground mb-6">
          S-Fold Sheer Curtains for Contemporary <em className="italic">Melbourne Interiors</em>
        </h2>
        <p className="text-body mb-6">
          S-fold sheer curtains are a stylish, contemporary choice for modern interiors. Named for the soft 'S' shape formed by the fabric, this heading style creates a uniform curve that gracefully falls from the ceiling to the floor by using a track that spaces the pleats evenly. It resembles and is sometimes interchanged with the 'wave-fold' heading style that creates a similar soft, flowing, and symmetrical look that works well in modern interiors.
        </p>
        <p className="text-body mb-6">
          S-fold sheer curtains can be hand traversed and manually operated or upgraded and installed on motorized tracks that open and close at the touch of a button or voice command. S-fold sheers can stack to the left, right, or open from the centre, and can also be designed as free flowing — ideal for wide expanses of glass or rooms that require flexibility.
        </p>
        <p className="text-body mb-8">
          S-fold sheer curtains remain incredibly popular in 2025 for their clean lines and contemporary look that suits both minimalist and high end interiors. Popular fabrics like linen, linen blends and linen-look polyesters in shades of white, warm greys and earthy neutral tones remain the sought after choice for Melbourne home owners.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: WHITE SHEER CURTAINS ── */}
      <AnimatedSection 
        imageUrl={sheerCurtainsWhite}
        imagePosition="left"
        className="bg-secondary"
        caption="White Sheer Curtains • Mount Eliza Project"
      >
        <span className="label-uppercase block mb-4">Most Popular Choice</span>
        <h2 className="heading-section text-foreground mb-6">
          White Sheer Curtains Melbourne – Still the Most Popular Look in <em className="italic">2025</em>
        </h2>
        <p className="text-body mb-6">
          White sheer curtains continue to be Melbourne's most sought-after window furnishing, and for good reason. Whether you're searching for white sheer curtains, white linen curtains, or the popular white S-fold curtains, shades of white remains the number one choice for sheer curtains. For over five years, white curtains have dominated interiors for their ability to make a space feel brighter, bigger, cleaner and more open.
        </p>
        <p className="text-body mb-6">
          Especially when installed wall-to-wall and ceiling-to-floor, white sheers don't draw attention or close in the room — instead, they enhance the sense of space without competing with your décor. White works with any colour palette, so there's no need to worry about a colour that will date, matching new furniture or repainting walls. In 2025, the most in-demand window treatment product in Melbourne homes is white sheer curtains with an S-fold heading, in a textured linen, linen-blend or polyester fabric — minimal, tailored, and effortlessly modern.
        </p>
        <p className="text-body mb-8">
          At Tiptop Blinds, we source hundreds of white sheer curtain fabrics, with each range typically including three white tones: a pearl or vanilla shade for a soft off-white look, a crisp chalk white, and a bright snow white. We usually recommend choosing a subdued white to avoid harsh contrast and to promote a calm, restful space.
        </p>
        <button onClick={openPlans} className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors cursor-pointer group">
          <Upload className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span className="underline underline-offset-2">Upload your plans for a free quote</span>
        </button>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection 
        imageUrl={showroomHero}
        overlayText={true}
      >
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Experience Our Fabrics at the Clayton Showroom
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Touch and feel our extensive fabric library. Our design consultants are ready to 
            help you choose the perfect sheer curtains for your home. See our motorised 8-metre 
            S-fold display in action.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="brass" size="lg" onClick={openCalendly}>
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 3: LINEN SHEER CURTAINS ── */}
      <motion.section
        className="section-padding overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="label-uppercase block mb-4">Natural Luxury</span>
              <h2 className="heading-section text-foreground mb-6">
                Linen Sheer Curtains – A Natural Fibre Loved in <em className="italic">Melbourne Homes</em>
              </h2>
              <p className="text-body mb-6">
                In 2025, pure linen is the most sought-after fabric for sheer curtains across Melbourne, favoured by interior designers, architects, and homeowners building or renovating. Linen curtains are made from natural flax fibres, offering a raw, organic beauty that no synthetic fabric can replicate. The soft crinkle and relaxed drape of linen give it a unique, lived-in look that linen lovers really appreciate — similar to how pure linen clothing naturally creases.
              </p>
              <p className="text-body mb-6">
                Different linen fabrics vary in texture, weave, transparency, and how much they crease. Some styles come across more crushed and casual, while others hang more cleanly with only minimal creasing. Linen also lends itself beautifully to all heading styles, whether you're after S-fold linen curtains, pencil pleat linen sheers, or classic pinch pleat linen sheer curtains. Some of our favourite pure linen fabrics, on display in the Tiptop Blinds showroom, include James Dunlop Laconia Air, Warwick's Linea Portofino, and the divine, soft Warwick Tiamo.
              </p>
              <p className="text-body mb-8">
                Because it's a natural fibre, linen costs more to produce than linen-look polyester or blended fabrics. We recommend pairing linen curtains with a motorised blockout roller blind or lining to protect them and extend their life, particularly on north- or west-facing windows in Melbourne where constant sun exposure can bleach the fabric.
              </p>
              <Button asChild variant="premiumOutline">
                <Link to="/products/curtains/sheer-curtains">
                  View All Curtain Options
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="relative w-full aspect-[4/3] md:aspect-[3/4] rounded-sm overflow-hidden">
              <img loading="lazy" decoding="async"
                src="/images/linen-sheer-albert-park.jpg"
                alt="Linen sheer curtains installation in Albert Park Melbourne home"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm hidden md:block">
                <p className="text-xs text-muted-foreground">Pure Linen Sheers • Albert Park</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── BLOCK 4: LINEN BLEND CURTAINS ── */}
      <motion.section
        className="section-padding overflow-hidden bg-secondary"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 relative w-full aspect-[4/3] md:aspect-[3/4] rounded-sm overflow-hidden">
              <img loading="lazy" decoding="async"
                src="/images/linen-blend-liberty.jpg"
                alt="Linen blend sheer curtains in Melbourne interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm hidden md:block">
                <p className="text-xs text-muted-foreground">Linen Blend Sheers • Melbourne</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="label-uppercase block mb-4">Best Value</span>
              <h2 className="heading-section text-foreground mb-6">
                Linen Blend Sheer Curtains – <em className="italic">The Most Popular Choice for Melbourne Interiors</em>
              </h2>
              <p className="text-body mb-6">
                Linen blend fabrics are by far the most popular choice for sheer curtains at Tiptop Blinds, especially among Melbourne homeowners, designers, and architects looking to achieve a high-end, designer look at an affordable price. These fabrics offer the best of both worlds — the organic texture, natural crinkle, and sophistication of pure linen sheers, with the added benefit of durability, stability, and a more accessible price point.
              </p>
              <p className="text-body mb-6">
                Customers can achieve the look of a linen S-fold curtain — including the soft drape, texture, natural crease and crinkle and depth of colour — without the maintenance concerns or higher cost of pure linen. Each linen blend fabric is different, with its own level of transparency, texture, softness, and crease.
              </p>
              <div className="bg-background p-6 rounded-sm mb-8">
                <p className="text-sm font-medium text-foreground mb-2">Featured in our Clayton Showroom:</p>
                <p className="text-muted-foreground text-sm">
                  Zepel's Allusion cascading from a cathedral-height angled ceiling with a deep 20cm hem — puddled to perfection. Available in 20+ colours, with Pearl, Sesame and Rattan being the most popular.
                </p>
              </div>
              <Button asChild variant="premium">
                <Link to="/contact">
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── BLOCK 5: LINEN-LOOK POLYESTER ── */}
      <AnimatedSection
        imageUrl="/images/linen-look-berwick.jpg"
        imagePosition="right"
        caption="Linen-Look Polyester • Berwick Project"
      >
        <span className="label-uppercase block mb-4">Affordable Elegance</span>
        <h2 className="heading-section text-foreground mb-6">
          Linen-Look Polyester Sheer Curtains – <em className="italic">Affordable Elegance for Every Melbourne Home</em>
        </h2>
        <p className="text-body mb-6">
          Over the past five years, sheer curtains have become a staple in Melbourne homes — whether it's a dream renovation, a build by volume builders like Henley, Carlisle, Metricon, or Carter Grange, or a custom-designed forever home. Homeowners and designers alike are choosing S-fold sheer curtains for living areas, master bedrooms, home offices, and even bathrooms, adding wall-to-wall and ceiling-to-floor sheers to almost all windows in the home.
        </p>
        <p className="text-body mb-6">
          For those wanting the look of linen sheer curtains — natural, textured, and elegant — without the price tag of pure linen, polyester linen-look sheers are the ideal solution. These low-maintenance, washable, and budget-friendly sheer curtain fabrics come in countless options. Popular fabrics include Nettex's Bali or Vevey, Charles Parsons' Drake, and many others.
        </p>
        <div className="bg-secondary p-6 rounded-sm mb-8">
          <p className="text-sm font-medium text-foreground mb-2">Our Clayton Showroom Feature:</p>
          <p className="text-muted-foreground text-sm">
            Our motorised 8-metre S-fold white sheer curtain in Nettex's Vevey Vanilla shows how linen-look sheer S-fold curtains can be affordable, low-maintenance, and absolutely beautiful.
          </p>
        </div>
        <ul className="space-y-3 mb-8">
          {[
            "Low-maintenance and machine washable on delicate",
            "Budget-friendly without sacrificing style",
            "Available in white, warm neutrals and grey tones",
            "Ideal for north- and west-facing sun-exposed windows"
          ].map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span className="text-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">Book a Free Measure & Quote <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 6: MOTORISED CURTAINS ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Smart Home Ready</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Motorised Sheer Curtains – Effortless Luxury for <em className="italic">Every Window</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                At Tiptop Blinds all curtains — whether S-fold, wave fold, pencil pleat, or pinch pleat — can be motorised, transforming them into electric curtains. With a simple remote, app, or voice command via Siri, Alexa or Google Home, your motorised sheers can glide open or closed effortlessly.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Motorised curtains are also an energy-efficient solution, helping regulate temperature and reducing the need for heating or cooling. Electric sheer curtains are especially ideal for double-height windows, void areas, staircases, or period homes with extra high ceilings.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8">
                In large open-plan living areas, where as many as 4 or 6 large windows require a sheer curtain, we highly recommend automated curtain operation. One 15-channel remote can control 15 individual curtains, or all at once. Tiptop Blinds offers battery or hardwired motor options from Somfy, Acmeda and other suppliers.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Control with remote, app, or voice (Siri, Alexa, Google Home)",
                  "Timer and scheduling options for energy efficiency",
                  "Ideal for double-height windows and hard-to-reach areas",
                  "Battery and hardwired options available from Somfy & Acmeda"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-primary-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="brass" size="lg">
                <Link to="/contact">
                  Learn About Motorisation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div>
              <VideoSection videoId="rIRdHoFX4TQ" title="Motorised Sheer Curtains Melbourne" />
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

      {/* ── BLOCK 7: HEADING STYLES ── */}
      <AnimatedSection
        imageUrl="/images/curtain-heading-ercildoune.jpg"
        imagePosition="right"
        caption="Heading Styles • Ercildoune Project"
      >
        <span className="label-uppercase block mb-4">Beyond S-Fold</span>
        <h2 className="heading-section text-foreground mb-6">
          Curtain Heading Styles: Discover the Perfect Look for <em className="italic">Your Home</em>
        </h2>
        <p className="text-body mb-6">
          While S-fold sheer curtains remain the most popular and sought-after heading style for sheer curtains, they are not the only option we recommend. To achieve a designer look, it's worth exploring other heading styles that may better suit your home's character.
        </p>
        <div className="space-y-4 mb-8">
          {[
            { title: "Pinch Pleat", desc: "A classic, timeless aesthetic — perfect for traditional, period and French Provincial homes. Stunning in sheer linen, linen blends or chunky open weaves." },
            { title: "Pencil Pleat (Knife Pleat)", desc: "Quietly making a return. Our Clayton showroom showcases the Elongated Pencil Pleat — a dramatic 25cm deep pleat that creates a relaxed yet elegant flow." },
            { title: "Box Pleat (Flat Pleat)", desc: "A smart solution for narrow spaces, often suitable for homes with existing pelmets, projecting only 5mm. Clean, tailored lines for a minimalist finish." },
          ].map((item, i) => (
            <div key={i} className="border-l-2 border-accent pl-4">
              <p className="font-medium text-foreground mb-1">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
        <Button asChild variant="premium">
          <Link to="/products/curtains/sheer-curtains">
            Discuss Your Style Options
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 8: HEM OPTIONS ── */}
      <DualImageSection
        image1="/images/hem-hawthorn-puddled.jpg"
        image2="/images/hem-clyde-north-floor.jpg"
        imagePosition="left"
        className="bg-secondary"
      >
        <span className="label-uppercase block mb-4">The Perfect Finish</span>
        <h2 className="heading-section text-foreground mb-6">
          Understanding Hem Options for <em className="italic">Sheer Curtains</em>
        </h2>
        <p className="text-body mb-6">
          There are several hem finishes available for sheer curtains, each offering a distinct aesthetic and practical benefit. One of the most popular options is having the curtain sit just off the floor — typically around one centimetre above. This creates a clean, architectural look that remains perfectly in place, allows for easy cleaning underneath, and is ideal for homes with small children, pets, or robotic vacuum cleaners.
        </p>
        <p className="text-body mb-8">
          Interior designers often specify sheer curtains that are lightly puddled or "kissing the floor," where the fabric gently rests on the timber floors or carpets for a more high-end, designer aesthetic. A fuller puddled hem — where curtains are deliberately longer — is commonly used with natural fabrics like pure linen, which absorb moisture and can drop with seasonal changes. Some sheer fabrics feature a weighted hem, offering a seamless line of transparency from heading to hem; others are finished with a folded hem — typically 7cm deep or up to 25cm for high ceilings.
        </p>
        <div className="bg-background p-6 rounded-sm mb-8">
          <p className="text-sm text-muted-foreground italic">
            Visit the Tiptop Blinds Clayton showroom to see these hem options in full-size and know you are making the right decision for your project.
          </p>
        </div>
        <Button asChild variant="premiumOutline">
          <Link to="/showroom">Visit Our Showroom <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 9: FABRIC OPTIONS ── */}
      <motion.section
        className="relative section-padding overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img loading="lazy" decoding="async"
            src="/images/fabric-showroom-bg.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>

        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Make the Right Choice</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Choosing the Right Fabric for <em className="italic">Your Home</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Sheer curtains — whether S-fold, pencil or pinch pleat — are a timeless feature in Melbourne interiors, valued for their elegance, functionality, and versatility. While all sheer curtains allow you to see through the fabric and out to the view beyond, no two offer exactly the same level of transparency. Some are ultra-sheer and open, while others have texture, slub and pattern.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Their popularity stems from three key benefits: they provide daytime privacy from the outside in, allow clear views from inside the home, and add softness, diffused light, and acoustic comfort. When selecting fabric, most homeowners begin with colour — an element as important as paint and flooring, especially in homes where the same sheer curtain is used across many rooms.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8">
                Fabric composition and texture are equally important. Pure linens have a beautiful, natural crinkle and a softness that linen blends mimic with added durability. Linen-look polyesters offer structure and a crease-free finish. For west- and north-facing windows, sun exposure should be considered — pure linen may not be suitable without blockout protection.
              </p>
              <Button asChild variant="brass">
                <Link to="/contact">
                  Book a Free Consultation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {[
                { label: "Pure Linen", desc: "Natural flax fibre, organic beauty, soft crinkle. Best for south-facing and protected windows." },
                { label: "Linen Blend", desc: "Best of both worlds — linen texture with polyester durability. Most popular choice." },
                { label: "Linen-Look Polyester", desc: "Budget-friendly, low-maintenance, washable. Ideal for sun-facing windows." },
                { label: "Open Weave", desc: "Chunky textures and 70s-inspired weaves making a design comeback in 2025." },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-primary-foreground/10 border border-primary-foreground/20 rounded-sm hover:border-accent transition-colors">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-primary-foreground mb-1">{item.label}</p>
                    <p className="text-sm text-primary-foreground/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── BLOCK 10: DOUBLE CURTAINS ── */}
      <DualImageSection
        image1="/images/double-curtains-sheer-blockout.jpg"
        image2="/images/double-curtains-stkilda.jpg"
        imagePosition="right"
        className="bg-secondary"
      >
        <span className="label-uppercase block mb-4">Day & Night Privacy</span>
        <h2 className="heading-section text-foreground mb-6">
          Double Curtains – Sheer & Blockout <em className="italic">Together</em>
        </h2>
        <p className="text-body mb-6">
          Double curtains — combining a sheer curtain with a blockout curtain on the same or separate tracks — offer the ultimate in flexibility and design. During the day, the sheer curtain filters soft light and provides privacy. At night, the blockout curtain glides across to completely darken the room and ensure total privacy.
        </p>
        <p className="text-body mb-8">
          There are several ways to achieve this look. Two curtain tracks with sheer curtains in front and blockout curtains behind; a single ceiling track with both sheer and blockout on independent gliders; or sheer curtains closest to the window with beautiful blockout drapes in front for a more dramatic, layered look. At Tiptop Blinds, we can design the perfect double curtain system for your space, whether it's a master bedroom, living area, or home theatre.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Explore Double Curtain Options
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 11: SHEERS + BLOCKOUT ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl={blockoutCurtains1}
        imagePosition="left"
        caption="Sheers & Blockout Rollers • Mount Eliza"
      >
        <span className="label-uppercase block mb-4">Melbourne's Favourite Combo</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains with Blockout Roller Blinds – <em className="italic">The Most Popular Combination</em>
        </h2>
        <p className="text-body mb-6">
          Sheer curtains paired with blockout roller blinds have become the most popular window furnishing combination in Melbourne homes. Sheer curtains provide daytime privacy, soft diffused natural light and a designer touch to any space — but they become completely transparent at night. When it's dark outside and the lights are switched on inside, the view into the home is completely visible.
        </p>
        <p className="text-body mb-6">
          That's where blockout roller blinds come in. Discreetly positioned behind the sheer curtain — either within the window reveal or ceiling-mounted — blockout roller blinds are lowered in the evenings or when heat and sun protection are needed. During the day, they fully retract and can disappear entirely, especially when concealed inside recessed pelmets.
        </p>
        <p className="text-body mb-8">
          Roller blinds are also highly economical, with magnificent fabric ranges to choose from, and can be motorised for as little as $250 per blind — offering added comfort, particularly in bedrooms and living areas.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/products/blinds/roller-blinds">
            View Roller Blinds
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 12: DECORATIVE RODS ── */}
      <AnimatedSection
        imageUrl="/images/designer-sheer-rods.jpg"
        imagePosition="right"
        className="bg-secondary"
        imageClassName="object-top"
      >
        <span className="label-uppercase block mb-4">Designer Hardware</span>
        <h2 className="heading-section text-foreground mb-6">
          Designer Sheer Curtains with Decorative <em className="italic">Curtain Rods</em>
        </h2>
        <p className="text-body mb-6">
          Sheer curtains with classic heading styles like pinch pleat, pencil pleat, and the more contemporary S-fold offer a bespoke finish for more traditional and classic homes. These refined heading styles are often selected for formal living rooms, heritage homes, French Provincial interiors and period architecture — but look equally striking in modern spaces when paired with the right fabrics and hardware.
        </p>
        <p className="text-body mb-6">
          Decorative curtain rods elevate the look further. While matte black is by far the most popular choice for modern homes, these rods are available in a wide range of finishes including glossy black, brushed silver, chrome, pewter, gold, and more. They can be enhanced with finials — decorative end caps — for a more classic or ornate feel.
        </p>
        <p className="text-body mb-8">
          At Tiptop Blinds, you can choose from single or double decorative curtain rods, so it's easy to layer sheer curtains with blockouts. The Vanda range of decorative rods, known for their quality and design, is on display in our Clayton showroom.
        </p>
        <Button asChild variant="premium">
          <Link to="/products/curtains/sheer-curtains">View All Curtains <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 13: STACKBACK ── */}
      <AnimatedSection
        imageUrl="/images/stackback-berwick.jpg"
        imagePosition="left"
      >
        <span className="label-uppercase block mb-4">Important to Know</span>
        <h2 className="heading-section text-foreground mb-6">
          Where Do Curtains Go When You Open Them? <em className="italic">Understanding Stackback</em>
        </h2>
        <p className="text-body mb-6">
          When sheer curtains are drawn open, the fabric needs to move somewhere along the track. It can stack to the left, to the right, or split in the middle for a center-opening look. In some cases, curtains are free-flow, meaning they can move anywhere along the track. The fabric that gathers at the side (or sides) of the window when open is called the curtain stackback — and it's one of the most overlooked aspects of curtain planning.
        </p>
        <p className="text-body mb-6">
          As a general rule, around 30% of the curtain track length will be taken up by stackback. For center-opening curtains, this is split equally between the left and right. Where possible, we recommend extending curtain tracks wall-to-wall, so the stackback can rest neatly against the wall, keeping the window completely clear.
        </p>
        <div className="bg-secondary p-6 rounded-sm mb-8">
          <p className="text-sm font-medium text-foreground mb-3">Stackback by heading style:</p>
          <ul className="space-y-2">
            {[
              "S-fold & Wave Fold — largest stackback, requires most wall space",
              "Pencil Pleat — medium stackback, versatile",
              "Pinch Pleat — smaller stackback than S-fold",
              "Motorised curtains — typically larger stackback than manual"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <Button asChild variant="premiumOutline">
          <Link to="/showroom">Discuss Your Window Layout <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 14: MIX & MATCH ── */}
      <DualImageSection
        image1={blockoutCurtains2}
        image2={bayWindow1}
        imagePosition="right"
        className="bg-secondary"
        caption="Elevated Pairings • Melbourne Installations"
      >
        <span className="label-uppercase block mb-4">Elevated Pairings</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheers with Shutters, Romans & <em className="italic">External Venetians</em>
        </h2>
        <p className="text-body mb-6">
          While sheer curtains paired with blockout roller blinds remain the most popular combination at Tiptop Blinds, there are other architectural and design-forward options that offer just as much function — with added character and sophistication.
        </p>
        <div className="space-y-4 mb-8">
          {[
            { title: "Plantation Shutters", desc: "A timeless choice, particularly in Melbourne's Art Deco, period, and classic homes. Installed behind sheer curtains, they provide full night-time privacy and elegant curb appeal." },
            { title: "Roman Blinds", desc: "A stylish alternative, especially when paired with sheer curtains. The mix of textures and layers adds depth to a room. Roman blinds tuck neatly into a pelmet for a clean finish." },
            { title: "External Aluminium Venetians", desc: "For a true minimalist look, motorised aluminium Venetian blinds installed externally offer complete privacy and sunlight control — without interrupting the interior view." },
          ].map((item, i) => (
            <div key={i} className="border-l-2 border-accent pl-4">
              <p className="font-medium text-foreground mb-1">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
        <Button asChild variant="premium">
          <Link to="/contact">Book a Free Consultation <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 15: CATHEDRAL CEILINGS ── */}
      <AnimatedSection
        imageUrl="/images/cathedral-ceilings.jpg"
        imagePosition="left"
      >
        <span className="label-uppercase block mb-4">Architectural Spaces</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains for Cathedral <em className="italic">Ceilings</em>
        </h2>
        <p className="text-body mb-6">
          Cathedral ceilings, gabled ceilings, and raked ceilings are increasingly popular in contemporary Melbourne architecture. These raked rooflines bring drama, natural light, and a sense of space to the home. At Tiptop Blinds, we often design sheer curtains for these striking spaces — each requiring thoughtful, customised solutions.
        </p>
        <p className="text-body mb-6">
          When windows are square or rectangular but the ceiling is angled, we usually recommend installing a horizontal wall-mounted track just above the window. This allows the sheer curtain to function normally, while the triangular space above is left open for a clean architectural finish. If the window is gabled or triangular, we can install a fixed sheer curtain on a sloped track that follows the angle of the ceiling.
        </p>
        <p className="text-body mb-8">
          A stunning example of this treatment can be viewed at our Clayton showroom, where a fixed white linen S-fold sheer curtain is installed above the reception desk on a raked ceiling — an elegant solution for a challenging architectural feature.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/showroom">View Our Showroom <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 16 + 22: RECESSED PELMETS ── */}
      <motion.section
        className="section-padding bg-secondary overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="label-uppercase block mb-4">Seamless Finish</span>
              <h2 className="heading-section text-foreground mb-6">
                Recessed Pelmets vs <em className="italic">Ceiling Mount Tracks</em>
              </h2>
              <p className="text-body mb-6">
                We recommend all sheer curtains be installed from ceiling to floor to achieve a polished, elegant finish. There are three main ways to do this.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { title: "Ceiling Mount Track", desc: "Fixed directly to the ceiling, sits around 1cm below it. The sheer curtain hangs down from this track, giving a minimal, architectural look. Most common method." },
                  { title: "Wall-Mounted Track", desc: "For homes with decorative cornices, wall-mounted curtain tracks installed just beneath the cornice are often a better choice." },
                  { title: "Recessed Pelmet", desc: "Built into the ceiling cavity — usually during construction — concealing the curtain track entirely. The most bespoke, high-end solution." },
                ].map((item, i) => (
                  <div key={i} className="border-l-2 border-accent pl-4">
                    <p className="font-medium text-foreground mb-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-background p-6 rounded-sm mb-8">
                <p className="text-sm font-medium text-foreground mb-3">Recommended cavity depths for recessed pelmets:</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• <strong className="text-foreground">120mm</strong> — S-fold sheer curtains only</li>
                  <li>• <strong className="text-foreground">200mm</strong> — Sheer curtains paired with blockout roller blinds</li>
                  <li>• <strong className="text-foreground">250mm</strong> — Double curtain tracks (sheer + blockout)</li>
                </ul>
              </div>
              <Button asChild variant="premium">
                <Link to="/showroom">Discuss Your Build <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </div>
            <div className="relative overflow-hidden rounded-sm">
              <img loading="lazy" decoding="async" src="/images/recessed-pelmets.jpg" alt="Recessed pelmet and ceiling mount track installation" className="w-full h-auto object-cover rounded-sm" />
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── BLOCK 17: BLACK CURTAIN TRACKS ── */}
      <AnimatedSection
        imageUrl="/images/black-track-mount-eliza.jpg"
        imagePosition="right"
      >
        <span className="label-uppercase block mb-4">Designer Detail</span>
        <h2 className="heading-section text-foreground mb-6">
          The Power of a Black Curtain <em className="italic">Track</em>
        </h2>
        <p className="text-body mb-6">
          At Tiptop Blinds, most of our sheer curtains are installed on designer, ceiling-mounted tracks for a clean, architectural look. These low-profile tracks sit just below the ceiling, so the curtain becomes the main feature. You can choose between a slim square or oval-shaped profile, depending on the look you're going for.
        </p>
        <p className="text-body mb-6">
          While white tracks are by far the most popular — blending seamlessly with the ceiling — there are occasions when a black track creates something truly special. When sitting above the S-fold or pencil pleat heading styles, a black track creates a subtle shadow line that adds depth and contrast. This look is especially striking in homes with black window frames, black tapware, furniture, or other dark accents.
        </p>
        <p className="text-body mb-8">
          Black is also available for motorised curtain tracks, offering both function and style without compromise. In the right setting, simply choosing a black curtain track over a white one can elevate the entire room — introducing a high-end, designer aesthetic that feels intentional, tailored, and remarkably refined.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/products/curtains/sheer-curtains">Explore Track Options <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 18: VOID CURTAINS ── */}
      <DualImageSection
        image1={voidCurtains1}
        image2={voidCurtains2}
        imagePosition="left"
        className="bg-secondary"
        caption="Void Curtains • Arbor Street & Berwick"
      >
        <span className="label-uppercase block mb-4">Double-Height Spaces</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains in Voids: Making the Most of <em className="italic">Double-Height Spaces</em>
        </h2>
        <p className="text-body mb-6">
          Voids — those striking double-height spaces often found in entryways, staircases, and living rooms — offer the perfect opportunity to showcase sheer curtains. These architectural features, typically seen in two-storey homes where the ceiling reaches 5 or 6 metres, bring in abundant natural light and elevate the sense of space. There's nothing quite like sheer S-fold curtains to finish the look — those long, vertical waves bring a sense of height and elegance from floor to ceiling.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds, we always recommend motorising these sheer curtains as manually opening and closing them is not practical. If you're building or renovating, we recommend reaching out to us during the frame stage — this gives your builder time to rough in Molex cables, so there's no need for extra electrical work later on.
        </p>
        <p className="text-body mb-8">
          Access is another important consideration — we are well prepared with scaffolds available for hire. Because no sheer curtain fabric is manufactured wide enough for such long drops, expect to see vertical French seams in your void curtains. When done well, they blend beautifully and add to the tailored, luxurious finish.
        </p>
        <Button asChild variant="premium">
          <Link to="/showroom">Plan Your Void Curtains <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 19: BLOCKOUT CURTAINS ── */}
      <DualImageSection
        image1="/images/blockout-liberty.jpg"
        image2="/images/blockout-wellington.jpg"
        imagePosition="right"
      >
        <span className="label-uppercase block mb-4">Full Privacy & Darkness</span>
        <h2 className="heading-section text-foreground mb-6">
          Blockout Curtains – Practical and <em className="italic">Stylish Privacy</em>
        </h2>
        <p className="text-body mb-6">
          While sheer curtains remain a favourite for daytime privacy and soft light, many homeowners and designers prefer the simplicity and full coverage of blockout curtains. Also known as lined curtains, these combine your choice of fabric — whether it's a lightweight linen blend, a textured open weave, or a heavier, solid fabric — with a special blockout lining sewn directly to the fabric at the heading, creating a single curtain that blocks out light and ensures privacy.
        </p>
        <p className="text-body mb-6">
          Even fabrics that look solid or textured often let some light through, especially if they're sheer or loosely woven. That's why the lining — typically a high-quality 3-pass blockout fabric — is essential for complete room darkening and privacy at night.
        </p>
        <p className="text-body mb-8">
          Blockout curtains work beautifully in classic and traditional homes, particularly in formal living rooms or smaller windows where you want elegant framing. They can be made with any heading style — from pencil pleats to pinch pleats and of course the popular S-folds — and installed on ceiling-mount tracks, decorative rods, or inside recessed pelmets.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">Explore Blockout Options <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 20: CURVED TRACKS ── */}
      <AnimatedSection
        imageUrl={curvedTrack2}
        imagePosition="left"
        caption="Curved & Bent Tracks • Wellington"
        className="bg-background"
        imageClassName="object-top"
        imageBackground
      >
        <span className="label-uppercase block mb-4">2025 Trend</span>
        <h2 className="heading-section text-foreground mb-6">
          Curved & Bent Curtain <em className="italic">Tracks</em>
        </h2>
        <p className="text-body mb-6">
          Curves are everywhere in 2025 design — from rounded facades and curved kitchen islands to arched walls, rounded joinery, and sculptural furniture. It's no surprise that curved curtain tracks are becoming just as essential. When your architecture leans into curves, your window furnishings should follow suit. Even in homes without curved walls, adding a curved curtain in the corner can soften the space and bring in that fashionable, trendy aesthetic — especially when paired with S-fold sheer curtains for a light, airy look.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds, we custom-bend curtain tracks to perfectly follow the shape of your space. Whether it's a single bend for a corner of the room, a double curve for a wall-to-wall curtain wrapping through multiple corners, or a pair of tracks — one for sheer curtains and one for blockouts — we can shape it to suit.
        </p>
        <p className="text-body mb-8">
          Curved curtain tracks can also be motorised for seamless operation. And for a truly elevated finish, we can recess the track into the ceiling — so the curtains appear to fall down from the ceiling with no visible hardware in sight.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">Design Your Curved Track <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 21: BAY & BOX WINDOWS ── */}
      <DualImageSection
        image1="/images/bay-stkilda.jpg"
        image2="/images/bay-box-window.jpg"
        imagePosition="right"
        className="bg-secondary"
        imageBackground
      >
        <span className="label-uppercase block mb-4">Heritage & Classic Homes</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains for Bay & <em className="italic">Box Windows</em>
        </h2>
        <p className="text-body mb-6">
          Bay windows and box windows are iconic features in many period, art deco, and classic-style homes — and at Tiptop Blinds, we treat them as the architectural hero of the space. Whether you're keeping the traditional charm of the original Victorian or Edwardian home or blending it with a modern extension and renovation, the window furnishings should always respect the style and intent of the home.
        </p>
        <p className="text-body mb-6">
          We specialise in designing sheer curtains for bay windows and box windows that work in harmony with both the architecture and interior decor. From curved and bent tracks that follow the exact shape of the window to classic tiebacks and decorative rods that evoke timeless elegance, we tailor every detail.
        </p>
        <p className="text-body mb-8">
          When using curved tracks, the sheer curtains draw open and stack to the side, gently covering part of the glass. Alternatively, curtains can be designed to run across the full width of the room, with the bay or box windows set behind them. We also offer wall-mounted double tracks — perfect for combining sheer curtains with blockout curtains on bay windows.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">Discuss Your Windows <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 22: BATHROOM SHEERS ── */}
      <AnimatedSection
        imageUrl="/images/bathroom-berwick.jpg"
        imagePosition="left"
      >
        <span className="label-uppercase block mb-4">Latest Trend</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains in <em className="italic">Bathrooms</em>
        </h2>
        <p className="text-body mb-6">
          It may sound unexpected, but sheer curtains in bathrooms are one of the latest trends taking the interior design world by storm. They bring a softness that beautifully balances the harder surfaces found in most bathrooms — tiles, stone, tapware and ceramic fittings — and create a calming, spa-like atmosphere.
        </p>
        <p className="text-body mb-6">
          Whether draped behind a freestanding bath for a dramatic, hotel-at-home feel or used to dress a window elsewhere in the room, sheer curtains in bathrooms add elegance, grandeur, and warmth. Sheers provide excellent daytime privacy while still letting light filter through. If the window isn't frosted, we recommend pairing them with a motorised roller blind, neatly fitted inside the reveal, for complete privacy at night.
        </p>
        <p className="text-body mb-8">
          At Tiptop Blinds, we suggest having sheer curtains finish just 1cm above the floor to allow for easy cleaning. There are plenty of moisture-tolerant fabric options, including polyesters and linen blends, that work beautifully in bathroom settings. We highly recommend this refined and luxurious window treatment, especially in master ensuites and guest bathrooms.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">Get a Free Quote <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 23: COMMERCIAL ── */}
      <AnimatedSection
        imageUrl={commercialSheers}
        imagePosition="right"
        caption="Commercial Sheers • Melbourne"
        className="bg-secondary"
      >
        <span className="label-uppercase block mb-4">Commercial Projects</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains for <em className="italic">Commercial Spaces</em>
        </h2>
        <p className="text-body mb-6">
          As sheer curtains continue to dominate residential interiors, the commercial sector has followed closely behind. From shopfronts to office fit-outs, sheer curtains are now a staple in modern commercial design. In retail spaces — whether it's a fashion boutique, hair salon, or skin clinic — sheer curtains bring softness, texture, and elegance, creating a warm and inviting atmosphere that enhances the customer experience.
        </p>
        <p className="text-body mb-6">
          Changing rooms often feature bold and bespoke sheer curtain designs in luxurious fabrics like velvet, plush textures, and linen blends. In hospitality venues, sheer curtains are being used to define spaces and improve acoustics, reducing noise in busy restaurants and cafés. Offices are also embracing sheer curtains for their daytime privacy and light diffusion, as well as their ability to minimise echo and glare in open-plan layouts.
        </p>
        <p className="text-body mb-8">
          Motorised sheer curtains are particularly popular in commercial spaces, offering seamless operation across large spans of glass at the touch of a button. At Tiptop Blinds, we specialise in supplying and installing sheer curtains for a wide range of commercial settings, including hotel rooms, retirement villages, retail, hospitality and more.
        </p>
        <Button asChild variant="brass">
          <Link to="/contact">
            Enquire About Commercial Projects
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 24: RECESSED PELMETS VS CEILING MOUNT ── */}
      <AnimatedSection
        imageUrl="/images/recessed-pelmets-ercildoune.jpg"
        imagePosition="left"
      >
        <span className="label-uppercase block mb-4">Installation Guide</span>
        <h2 className="heading-section text-foreground mb-6">
          Recessed Pelmets vs Ceiling Mount <em className="italic">Tracks</em>
        </h2>
        <p className="text-body mb-6">
          We recommend all sheer curtains be installed from ceiling to floor to achieve a polished, elegant finish. There are three main ways to do this.
        </p>
        <p className="text-body mb-6">
          The most common method is with a ceiling mount curtain track, which is fixed directly to the ceiling and sits around 1cm below it. The sheer curtain then hangs down from this track, giving a minimal, architectural look. In homes with decorative cornices, wall-mounted curtain tracks installed just beneath the cornice are often a better choice.
        </p>
        <p className="text-body mb-6">
          For a truly high-end, seamless finish, recessed pelmets offer the most bespoke solution. These are built into the ceiling cavity — usually during construction — and conceal the curtain track. When done properly, the track and hardware are not visible, whether the curtains are drawn or open. This architectural detail is popular in high-end custom built homes.
        </p>
        <p className="text-body mb-8">
          When designing recessed pelmets, we recommend leaving a cavity depth of 120mm for S-fold curtains, 200mm if pairing sheer curtains with blockout roller blinds, and 250mm for double curtain tracks with both a sheer and blockout curtain.
        </p>
        <Button asChild variant="premium">
          <Link to="/showroom">Discuss Your Build <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Customer Reviews</span>
            <h2 className="heading-section text-foreground mb-4">
              What Our Customers Say
            </h2>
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
                <AccordionTrigger className="text-left text-base">How can I make my living room look brighter without sacrificing privacy?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Choose sheer curtains in an S-fold heading style, in white or off-white. A very sheer, transparent fabric lets the eye travel through to outdoor views while offering privacy and still diffusing glare—making the space feel brighter, fresher, and more spacious.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-left text-base">Are sheer curtains still in style for 2025 and beyond?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes—absolutely. Sheer curtains are here to stay. Almost every window needs daytime privacy or sun protection, and sheer curtains offer both with effortless elegance, soft light diffusion, and a timeless, layered look that completes any interior.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-left text-base">What are the best curtains for a minimalist or coastal-style home?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  White or off-white sheer curtains in a linen blend suit both styles perfectly. In an S-fold heading, wall-to-wall and ceiling-to-floor, the transparent fabric with delicate texture and organic creasing adds softness, lightness, and a relaxed, natural feel.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-left text-base">Can you see through sheer curtains from the outside during the day?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  No, during the day, when the main light source is outside, sheer curtains block the view in. But at night, when it's dark outside and lights are on inside, sheer curtains become transparent and do not provide privacy.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger className="text-left text-base">What are some modern alternatives to heavy, traditional drapes?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Sheer curtains in an S-fold heading style offer a light, elegant alternative. They diffuse daylight, preserve views, and suit contemporary interiors. For full blockout, add a lining behind or choose double curtains with sheer at the front and blockout behind.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger className="text-left text-base">What is the most durable and easy-to-clean fabric for sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  100% polyester fabrics are the most durable—sunlight won't damage them over time. They're easy to maintain with spot cleaning, and some can be machine washed on delicate or dry-cleaned. Popular options include Nettex Bali and Vevey, Zepel Graceful and Charles Parsons Drake.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-7">
                <AccordionTrigger className="text-left text-base">How do I accurately measure my windows for custom-made sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Measure the width and the drop, and decide if the curtains will sit just off the floor, touch the floor, or puddle. Choose left, right, or center opening. Go wall-to-wall and ceiling-to-floor. Tiptop Blinds offers complimentary professional measure and install.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-8">
                <AccordionTrigger className="text-left text-base">What is the difference between S-fold, S-track, and pinch pleat sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  S-fold and S-track refer to the same modern wave-like curtain heading. Pinch pleat curtains, a more classic style from the 80s and 90s, come in double or triple pleats and are still popular today in classic and traditional homes made from contemporary fabrics.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-9">
                <AccordionTrigger className="text-left text-base">Do sheer curtains actually provide any insulation or UV protection?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  No, sheer curtains don't provide insulation as heat and cold easily pass through the fabric. However, they do offer some UV protection by creating a barrier that helps prevent furniture and flooring from fading or discoloration caused by direct sunlight.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-10">
                <AccordionTrigger className="text-left text-base">How do you properly layer sheer curtains behind blockout curtains or blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  There are three ways: first, blockout roller blinds on the window with sheer curtains wall-to-wall; two curtain tracks with sheer curtains in front and blockout curtains behind; third, sheer curtains closest to the window with beautiful blockout drapes in front.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-11">
                <AccordionTrigger className="text-left text-base">What is a realistic price for sheer curtains for a large sliding door in Melbourne?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  For a three-metre-wide sliding door, expect to pay around $1,000 for S-fold sheer curtains in linen-look polyester fabric. This price from Tiptop Blinds includes an on-site measure and professional installation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-12">
                <AccordionTrigger className="text-left text-base">Which companies offer free fabric samples for sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  At Tiptop Blinds' Clayton showroom, you can take free fabric samples of sheer curtains to help you decide. If a fabric isn't available in-store, simply request a sample, and we'll post it to you free of charge.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-13">
                <AccordionTrigger className="text-left text-base">What's the best way to get creases and wrinkles out of new sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Simply hang the curtains and let gravity naturally straighten the fabric. Linen blend or 100% linen curtains will have some creasing even after hanging, which is a beautiful, inherent characteristic cherished by linen lovers.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-14">
                <AccordionTrigger className="text-left text-base">How should I wash and care for my linen sheer curtains to prevent shrinking?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Do not wash linen sheer curtains yourself. Always call a professional curtain cleaner to remove and dry clean them off-site. Check and follow your supplier's specific care instructions carefully to avoid damage or shrinking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-15">
                <AccordionTrigger className="text-left text-base">What kind of curtain rod works best for lightweight sheer S-fold curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  When people say curtain rods, they usually mean decorative rods meant to be seen, not minimalist ceiling tracks. Vanda offers elegant rods with ball or mushroom finials and optional rings, while other brands also provide stylish options in black, brushed nickel, bronze, and many other finishes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-16">
                <AccordionTrigger className="text-left text-base">What are some elegant ways to tie back or style sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Fabric tiebacks made from the same curtain fabric are the most popular choice. Additionally, contemporary metal holdbacks mounted on the wall offer a stylish way to drape curtains casually while keeping them neatly pulled back.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>

        {/* FAQ JSON-LD Schema */}
        <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How can I make my living room look brighter without sacrificing privacy?", "acceptedAnswer": { "@type": "Answer", "text": "Choose sheer curtains in an S-fold heading style, in white or off-white." }},
            { "@type": "Question", "name": "Are sheer curtains still in style for 2025 and beyond?", "acceptedAnswer": { "@type": "Answer", "text": "Yes—absolutely. Sheer curtains are here to stay." }},
            { "@type": "Question", "name": "Can you see through sheer curtains from the outside during the day?", "acceptedAnswer": { "@type": "Answer", "text": "No, during the day sheer curtains block the view in. But at night they become transparent." }},
            { "@type": "Question", "name": "What is the most durable and easy-to-clean fabric for sheer curtains?", "acceptedAnswer": { "@type": "Answer", "text": "100% polyester fabrics are the most durable." }},
            { "@type": "Question", "name": "What is a realistic price for sheer curtains for a large sliding door in Melbourne?", "acceptedAnswer": { "@type": "Answer", "text": "For a three-metre-wide sliding door, expect to pay around $1,000 for S-fold sheer curtains." }},
          ]
        })}} />
      </section>

      <RecentProjects productTags={["sheer-curtains"]} productName="Sheer curtain" />

      {/* ── FINAL CTA ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-uppercase block mb-4 text-accent">Ready to Transform Your Home?</span>
            <h2 className="heading-section text-primary-foreground mb-6 max-w-2xl mx-auto">
              Book Your Free Measure & Quote Today
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Our expert team comes to you, measures every window, and provides a detailed quote — all completely free and with no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="brass" size="xl">
                <Link to="/contact">
                  Book a Free Measure & Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/showroom">
                  <MapPin className="w-5 h-5 mr-2" />
                  Visit Clayton Showroom
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      <SuburbLinksSection productSlug="sheer-curtains" productName="Sheer Curtains" />
      <CalendlyDialog />
      <SubmitPlansDialog />
    </Layout>
  );
};

export default SheerCurtainsPage;
