import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, HelpCircle, Shield, Sun, Ruler, Award, Zap, Settings, Eye } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { motion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { AwningsOfferPopup } from "@/components/LazyPopups";

// Top video gallery — matches Roller Blinds page tile layout
const zipscreenTopVideos = [
  { videoId: "HK4j_dMVLmU", title: "ZipScreen Blinds Melbourne – Tiptop Blinds" },
  { videoId: "RNbgII3G8DE", title: "ZipScreen Alfresco Project Showcase" },
  { videoId: "3ub7jlYXBr8", title: "ZipScreen Pergola Installation" },
];

const ZipscreenTopVideoCarousel = () => {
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
          {zipscreenTopVideos.map((video) => (
            <div key={video.videoId} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_48%] lg:flex-[0_0_31.5%]">
              <YouTubeEmbed videoId={video.videoId} title={video.title} />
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

// Images
import heroBannerImg from "@/assets/zipscreens/hero-banner.jpg?responsive";
import channelGuidedImg from "@/assets/zipscreens/channel-guided-system.jpg";
import pergolaOutdoorImg from "@/assets/zipscreens/pergola-outdoor.png";
import ziptrackBlindsImg from "@/assets/zipscreens/ziptrack-blinds.png";
import powderCoatingImg from "@/assets/zipscreens/powder-coating.png";
import zipscreenExtremeImg from "@/assets/zipscreens/zipscreen-extreme.png";
import blackMeshOutdoorImg from "@/assets/zipscreens/black-mesh-outdoor.png";
import blackMeshGardenImg from "@/assets/zipscreens/black-mesh-garden.png";
import clearPvcImg from "@/assets/zipscreens/clear-pvc.png";
import headboxCassetteImg from "@/assets/zipscreens/headbox-cassette.png";
import headboxHoodImg from "@/assets/zipscreens/headbox-hood.png";
import manualOperationImg from "@/assets/zipscreens/manual-operation.png";
import commercialHospitalityImg from "@/assets/zipscreens/commercial-hospitality.png";
import louveredPergolaImg from "@/assets/zipscreens/louvered-pergola.png";
import pleatedRomanPergolaImg from "@/assets/zipscreens/pleated-roman-pergola.png";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";
const zipscreenSpecialVideo = "/videos/zipscreen-special.mp4";
const zipscreenSpecialPoster = "/videos/zipscreen-special-poster.jpg";

const SpecialFeatureVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const attemptPlay = async () => {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    if (video.readyState >= 2) {
      setIsReady(true);
      void attemptPlay();
    }

    const handleCanPlay = () => {
      setIsReady(true);
      void attemptPlay();
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("play", () => setIsPlaying(true));
    video.addEventListener("pause", () => setIsPlaying(false));
    return () => {
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("play", () => setIsPlaying(true));
      video.removeEventListener("pause", () => setIsPlaying(false));
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(!isMuted);
  };


  return (
    <div
      className="relative overflow-hidden rounded-sm aspect-[9/16] max-w-sm mx-auto lg:mx-0 lg:ml-auto shadow-2xl ring-1 ring-background/10 bg-background/5 cursor-pointer group"
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={zipscreenSpecialVideo}
        poster={zipscreenSpecialPoster}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedData={() => setIsReady(true)}
        onError={() => setHasError(true)}
      >
        Your browser does not support embedded MP4 playback.
      </video>

      {/* Custom play/pause overlay */}
      {isReady && !hasError && (
        <>
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
            <div className="w-16 h-16 rounded-full bg-background/30 backdrop-blur-md flex items-center justify-center border border-background/20 transition-transform duration-300 hover:scale-110">
              {isPlaying ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-background">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-background ml-1">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              )}
            </div>
          </div>

          {/* Mute toggle */}
          <button
            onClick={toggleMute}
            className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-background/30 backdrop-blur-md flex items-center justify-center border border-background/20 transition-all duration-300 hover:bg-background/50 z-10"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-background">
                <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-background">
                <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
                <path d="M19.07 4.93a10 10 0 010 14.14" />
                <path d="M15.54 8.46a5 5 0 010 7.07" />
              </svg>
            )}
          </button>
        </>
      )}

      {!isReady && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/20 backdrop-blur-[2px]">
          <span className="text-xs uppercase tracking-[0.25em] text-background/70">Loading video</span>
        </div>
      )}

      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-foreground/80 text-center px-6">
          <p className="text-sm text-background/80">The video couldn&apos;t load inline.</p>
          <Button asChild variant="premiumOutline" size="sm" className="border-background/30 text-background hover:bg-background hover:text-foreground">
            <a href={zipscreenSpecialVideo} target="_blank" rel="noreferrer">Open Video</a>
          </Button>
        </div>
      )}
    </div>
  );
};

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
          {mobileImageUrl && <img loading="lazy" decoding="async" src={mobileImageUrl} alt={contentImageAlt(mobileImageUrl, "Zipscreen blinds", caption)} className="w-full h-full object-cover lg:hidden" />}
          <img loading="lazy" decoding="async" src={imageUrl} alt="" className={`w-full h-full object-cover ${mobileImageUrl ? 'hidden lg:block' : ''}`} />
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
                {mobileImageUrl && <motion.img src={mobileImageUrl} alt={contentImageAlt(mobileImageUrl, "Zipscreen blinds", caption)} className="w-full h-full object-cover lg:hidden" style={{ scale }} />}
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Zipscreen blinds", caption)} className={`w-full h-full object-cover ${mobileImageUrl ? 'hidden lg:block' : ''}`} style={{ scale }} />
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
                {mobileImageUrl && <motion.img src={mobileImageUrl} alt={contentImageAlt(mobileImageUrl, "Zipscreen blinds", caption)} className="w-full h-full object-cover lg:hidden" style={{ scale }} />}
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Zipscreen blinds", caption)} className={`w-full h-full object-cover ${mobileImageUrl ? 'hidden lg:block' : ''}`} style={{ scale }} />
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
              <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Zipscreen blinds")} className="absolute inset-0 w-full h-full object-cover" />
            </motion.div>
          </div>
          <div className="lg:col-span-4">
            <motion.div className="relative overflow-hidden rounded-sm aspect-[4/3] lg:aspect-[4/5]" style={{ y: y2 }}>
              <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Zipscreen blinds")} className="absolute inset-0 w-full h-full object-cover" />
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

const zipScreensJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" },
        { "@type": "ListItem", "position": 2, "name": "Outdoor", "item": "https://tiptopblinds.com.au/products" },
        { "@type": "ListItem", "position": 3, "name": "Zipscreen Blinds", "item": "https://tiptopblinds.com.au/products/outdoor/zipscreens" }
      ]
    },
    {
      "@type": "Product",
      "name": "Zipscreen Blinds Melbourne",
      "description": "Premium Zipscreen outdoor blinds with wind-rated channel-guided zip track system. UV protection, motorisation options, custom made and installed across Melbourne — Hawthorn, Kew, Brighton, Glen Waverley, Toorak, Caulfield, Mt Eliza and surrounding suburbs.",
      "brand": { "@type": "Brand", "name": "Tiptop Blinds" },
      "category": "Outdoor Blinds",
      "areaServed": { "@type": "City", "name": "Melbourne" },
      "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "1000", "highPrice": "4000", "offerCount": "5" },
      "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" }
    }
  ]
};

const ZipScreensPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const featuredTestimonials = getFeaturedTestimonials("awnings");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Zipscreen blinds Melbourne — wind-rated channel-guided outdoor blinds. Custom made & installed across Melbourne. Free measure. ★4.9 from 150+ reviews.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Zipscreen Blinds Melbourne | Outdoor Blinds | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Zipscreen blinds Melbourne — wind-rated channel-guided outdoor blinds. Custom made & installed. Free measure. ★4.9 from 150+ reviews.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/outdoor/zipscreens");
    return () => {
    };
  }, []);

  useEffect(() => {
    
    return () => {  };
  }, []);

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(zipScreensJsonLd) }} />
      {/* SEO */}
      <script suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Are ziptrak blinds expensive?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ziptrak, e-zip and Zipscreen blinds start at approximately $1,000 for a blind that is 2000mm wide by 2100mm drop. The price rises if you require a larger blind, add motorisation, choose a clear PVC fabric or add a cassette to enclose the fabric roll.",
                },
              },
              {
                "@type": "Question",
                name: "How much do ziptrak blinds cost?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A standard mesh fabric, manually operated Zipscreen blind with no pelmet box at approximately 2000mm width and 2400 drop will cost approximately $1,200. Prices vary by size, operation method, fabric and hood type.",
                },
              },
              {
                "@type": "Question",
                name: "What is the maximum size for zip screens?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Standard zip screens are available in up to 5.8m width. For wider openings, the Zipscreen Extreme system accommodates up to 7m width and 4m height.",
                },
              },
              {
                "@type": "Question",
                name: "What fabrics are available for zip screens?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Zip screens are available in mesh fabric providing 95% UV blockout, clear PVC for rain protection, and a range of colours and transparencies including 90% openness for superior visibility.",
                },
              },
              {
                "@type": "Question",
                name: "Can ZipScreen blinds be motorised?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, ZipScreen blinds can be fully motorised with Somfy, Acmeda or Bekker motors. They can be operated via remote control or integrated with a smart home hub for effortless control.",
                },
              },
              {
                "@type": "Question",
                name: "Are clear PVC ZipScreen blinds available?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, clear PVC ZipScreen blinds provide wind and rain protection without compromising visibility. They are ideal for south-facing areas, cafés, and spaces where views are the priority.",
                },
              },
            ],
          }),
        }}
      />

      {/* ── HERO ── */}
      <section className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}>
          <picture className="w-full h-full">
            {Object.entries(heroBannerImg.sources).map(([type, srcSet]) => (
              <source key={type} type={`image/${type}`} sizes="100vw" srcSet={srcSet} />
            ))}
            <img loading="eager" decoding="async"
              src={heroBannerImg.img.src}
              width={heroBannerImg.img.w}
              height={heroBannerImg.img.h}
              alt="ZipScreen blinds Melbourne — premium alfresco zip screens"
              className="w-full h-full object-cover object-center"
              fetchPriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center">
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Zipscreen Blinds Melbourne
          </motion.h1>
          <motion.p
            className="text-sm md:text-base text-white/70 tracking-[0.15em] uppercase mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          >
            Wind-Rated Channel-Guided Outdoor Blinds
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── TOP VIDEO GALLERY (matches Roller Blinds page layout) ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">ZipScreen Installations</h2>
          </div>
          <ZipscreenTopVideoCarousel />
        </div>
      </section>

      {/* ── 1. Zip Screens Stylish Alfresco Blinds ── */}
      <AnimatedSection imageUrl={channelGuidedImg} imagePosition="left" caption="ZipScreen alfresco blind — channel-guided system">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Channel-Guided System</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Zip screens — stylish <span className="italic font-extralight">alfresco blinds</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          ZipScreen alfresco blinds use a track-guided system that locks the fabric into side channels, keeping pergola and patio blinds secure as they glide smoothly up and down. This tensioned, retractable outdoor blind can be manual or fully motorised, creating a durable, weather-resistant outdoor shade solution that protects from sun, rain and wind—transforming your pergola or patio into a comfortable alfresco room. Loved by architects and homeowners, ZipScreen blinds maintain views and natural light while enabling year-round outdoor living.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Designed with a minimalist frame, these patio blinds retract into a discreet, powder-coated cassette when not in use. Ideal for enclosing alfresco areas, they come in a wide range of fabrics, colours and transparencies, including mesh fabrics and clear PVC. Our mesh fabrics offer up to 95% UV protection without sacrificing visibility, with 90% openness options for clearer outward views—perfect for pergola blinds. The tight, tensioned system prevents billowing, delivering a clean, modern finish.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          With spans up to 5.8m wide, ZipScreen patio blinds suit most outdoor spaces. For larger openings, the ZipScreen Extreme system reaches up to 7m wide and 4m high. Also popular as external window coverings, these retractable outdoor blinds reduce heat by shading glass from the outside, improving indoor comfort and energy efficiency.
        </p>
      </AnimatedSection>

      {/* ── 2. Elevating Your Outdoor Space ── */}
      <AnimatedSection imageUrl={pergolaOutdoorImg} imagePosition="right" caption="Pergola blinds — Melbourne outdoor entertaining">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Pergola Blinds</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Elevating your outdoor space with <span className="italic font-extralight">pergola blinds</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Zip screen blinds—also known as zip track blinds, eZip blinds or zip blinds—are now a staple in Melbourne alfresco and pergola design. In most modern homes, the alfresco is built under the main roofline, with two sides enclosed by the house (often large sliding doors from the living, meals or dining areas) and two open sides facing the outdoors. These open sections are where retractable outdoor blinds are essential, especially for north- and west-facing pergolas that receive harsh afternoon sun, or east-facing patios exposed to strong morning glare.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          In Melbourne's unpredictable climate, zip screen alfresco blinds provide more than just shade. The fully tensioned zip track system creates a sealed outdoor barrier that blocks wind, helping retain warmth and making the space comfortable even in cooler months—particularly when paired with outdoor heating. These pergola blinds also protect against rain and airborne debris like dust, sand and leaves, keeping your alfresco clean and usable year-round.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Whether for a patio, pergola or covered outdoor room, retractable zip blinds are a practical and stylish outdoor shade solution. Manufactured in our Clayton factory, Tiptop Blinds Zipscreens are available at factory-direct pricing, making high-quality alfresco enclosure more accessible for Melbourne homeowners.
        </p>
      </AnimatedSection>

      {/* ── Video Section 1 ── */}
      <AnimatedSection>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">See It In Action</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              ZipScreen blinds <span className="italic font-extralight">in motion</span>
            </h2>
          </div>
          <div className="aspect-video rounded-sm overflow-hidden">
            <YouTubeEmbed videoId="HK4j_dMVLmU" title="ZipScreen blinds demonstration" />
          </div>
        </div>
      </AnimatedSection>

      {/* ── 3. Melbourne Alfresco Design Context ── */}
      <AnimatedSection
        imageUrl={ziptrackBlindsImg}
        imagePosition="left"
        overlayText
      >
        <div className="max-w-xl py-16 md:py-24">
          <p className="text-white/60 text-sm tracking-[0.25em] uppercase mb-4 font-light">Melbourne Living</p>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
            Designed for Melbourne's <span className="italic font-extralight">outdoor lifestyle</span>
          </h2>
          <p className="text-white/80 leading-relaxed mb-6">
            In most modern homes, the alfresco is built under the main roofline, with two sides enclosed by the house and two open sides facing the outdoors. These open sections are where retractable outdoor blinds are essential, especially for north- and west-facing pergolas that receive harsh afternoon sun, or east-facing patios exposed to strong morning glare.
          </p>
          <p className="text-white/80 leading-relaxed mb-8">
            In Melbourne's unpredictable climate, zip screen alfresco blinds provide more than just shade. The fully tensioned zip track system creates a sealed outdoor barrier that blocks wind, helping retain warmth and making the space comfortable even in cooler months—particularly when paired with outdoor heating.
          </p>
          <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-foreground">
            <Link to="/contact">Get Expert Advice <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* ── 4. Motorised ZipScreen Blinds ── */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Smart Home Integration</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
            Motorised ZipScreen blinds for <span className="italic font-extralight">seamless control</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Motorised ZipScreen blinds allow alfresco areas to be shaded or opened to full sunlight at the touch of a button. Since the blinds are manufactured in our Clayton factory, we have full control over the motor options and installation, offering Somfy, Acmeda, Bekker motors—or any motor specified by the client.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The blinds can be operated via remote control or integrated with a smart home hub, providing effortless control from any device and enhancing the comfort, functionality, and luxury of your outdoor living space.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {[
              { icon: Zap, label: "Somfy Motors" },
              { icon: Settings, label: "Smart Home Ready" },
              { icon: Shield, label: "Weather Resistant" },
              { icon: Award, label: "Factory Direct" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2">
                <item.icon className="h-6 w-6 text-primary/60" />
                <span className="text-xs text-muted-foreground tracking-wide">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── 5. Alfresco Style ZipTrack Blinds ── */}
      <AnimatedSection imageUrl={ziptrackBlindsImg} imagePosition="right" caption="ZipTrack blinds — alfresco installation">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">ZipTrack System</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Alfresco Style <span className="italic font-extralight">ZipTrack blinds</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Alfresco Style ZipTrack blinds are engineered for smooth, controlled operation and exceptional weather performance, making them ideal for enclosed outdoor spaces like pergolas, patios and alfresco rooms. Unlike some other systems, ZipTrack blinds feature a unique tensioning design that allows the fabric to remain stable and quiet even with gusty Melbourne winds, reducing wear and tear over time.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The ZipTrack system also offers multiple mounting options—recessed, face‑fixed or fascia‑mounted—so the blinds can be integrated neatly into a wide variety of architectural settings without compromising aesthetics. Customisable bottom bars and colour‑matched hardware allow these blinds to blend seamlessly with modern home exteriors.
        </p>
      </AnimatedSection>

      {/* ── 6. Custom Powder Coating ── */}
      <AnimatedSection imageUrl={powderCoatingImg} imagePosition="left" caption="Custom powder coating — architectural integration">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Colour Matching</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Custom powder coating for <span className="italic font-extralight">seamless integration</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          ZipScreen blinds are designed to integrate seamlessly with your home's façade, thanks to a wide range of powder coat options across all visible components. The cassette or hood that houses the blind, along with the side channels and bottom bar, can all be powder coated to colour match your exterior—whether you're blending into a light render, bold architectural finish or darker modern palette.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Standard powder coat colours are available and widely specified by architects and interior designers across Melbourne homes. For more tailored projects, custom powder coating is also available on request, allowing you to perfectly align your ZipScreen alfresco or pergola blinds with any façade colour, with a small additional cost.
        </p>
      </AnimatedSection>

      {/* ── 7. ZipScreen Extreme ── */}
      <AnimatedSection
        imageUrl={zipscreenExtremeImg}
        mobileImageUrl="/images/zipscreens/TipTopBlinds-43.jpg"
        imagePosition="right"
        overlayText
      >
        <div className="max-w-xl py-16 md:py-24">
          <p className="text-white/60 text-sm tracking-[0.25em] uppercase mb-4 font-light">ZipScreen Extreme</p>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
            Up to 7m wide & <span className="italic font-extralight">4m high</span>
          </h2>
          <p className="text-white/80 leading-relaxed mb-6">
            Here, a ZipScreen Extreme alfresco blind spans Romy Dankner's Ivory House pergola, showcasing what's possible for wider and taller outdoor openings. Installed at Homeroom Studio's home in Caulfield, the cassette has been powder coated to blend seamlessly with the home's soft cream façade.
          </p>
          <p className="text-white/80 leading-relaxed mb-8">
            Whether fully retracted or lowered, this ZipScreen Extreme pergola blind sits effortlessly within the alfresco, delivering shade, scale and a refined, architectural finish. For larger spans using standard ZipScreen blinds, a removable post can also be incorporated, allowing multiple blinds to join and adapt to virtually any opening size.
          </p>
        </div>
      </AnimatedSection>

      {/* ── 8. Why Black is Most Popular ── */}
      <DualImageSection image1={blackMeshOutdoorImg} image2={blackMeshGardenImg}>
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Fabric Selection</p>
        <h3 className="text-2xl md:text-3xl font-light text-primary mb-4 leading-tight">
          Why black is the most popular <span className="italic font-extralight">mesh colour</span>
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
          Selecting the right fabric for ZipScreen alfresco blinds is essential to balance outdoor protection with uninterrupted garden views. Darker shades are often the best choice—black, charcoal, and deep greys enhance sightlines because the eye naturally travels through the contrast, making the blinds less noticeable when lowered.
        </p>
        <p className="text-muted-foreground leading-relaxed text-sm">
          These darker fabrics also enhance the vibrancy of outdoor colours, keeping greens lush and blues bright, so your garden and sky remain vivid even on sunny days.
        </p>
      </DualImageSection>

      {/* ── 9. Clear PVC ZipScreen Blinds ── */}
      <AnimatedSection imageUrl={clearPvcImg} imagePosition="left" caption="Clear PVC ZipScreen — uninterrupted views">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Clear PVC Option</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Clear PVC <span className="italic font-extralight">ZipScreen blinds</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Clear PVC ZipScreen blinds offer a unique solution where uninterrupted views are the priority. While less popular than traditional mesh fabrics—because they do not provide sun or glare protection—these blinds are ideal for spaces that require wind and rain protection without compromising visibility.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Clear PVC creates a solid barrier with no holes, keeping alfresco areas dry and comfortable even in cooler or wetter weather. They are commonly used in cafés and restaurants to enclose patios that do not receive direct sun, and often complement mesh ZipScreen blinds on other sides.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Clear PVC blinds are also perfect for preserving views of gardens, pools, or coastal scenery, making them a practical option for any alfresco or pergola area where weather protection and visibility are both priorities.
        </p>
      </AnimatedSection>

      {/* ── 10. Headbox Options ── */}
      <DualImageSection image1={headboxCassetteImg} image2={headboxHoodImg}>
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Headbox Design</p>
        <h3 className="text-2xl md:text-3xl font-light text-primary mb-4 leading-tight">
          Headbox options for <span className="italic font-extralight">ZipScreen blinds</span>
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
          When fully retracted, the fabric rolls neatly at the top and can be protected with either a fully enclosed cassette or an open hood. A cassette completely encloses the blind, shielding the fabric from sun, rain and debris for maximum longevity and a clean, architectural finish.
        </p>
        <p className="text-muted-foreground leading-relaxed text-sm">
          Alternatively, a hood provides partial coverage, offering protection from above while remaining a more cost-effective option. Both solutions integrate seamlessly with alfresco and pergola settings.
        </p>
      </DualImageSection>

      {/* ── 11. Manual Operation Options ── */}
      <AnimatedSection imageUrl={manualOperationImg} imagePosition="right" caption="Manual ZipScreen operation — spring-assisted">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Manual Operation</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Manual operation options for <span className="italic font-extralight">ZipScreen blinds</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          ZipScreen blinds offer two simple options for manual operation, making them a cost-effective choice since no electrician is required. The first is <strong>spring-assisted operation</strong>, where the blind is pulled down by hand and the pre-tensioned spring helps it rise smoothly. The blind can then be locked in place using the <strong>Ultra-Lock</strong> system, holding it securely at any height.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          The second option is a <strong>manual crank</strong>, which allows you to raise or lower the blind using a handle while engaging the same locking mechanism. Both methods provide controlled, flexible shading for pergolas and alfresco areas while keeping installation straightforward and affordable.
        </p>
      </AnimatedSection>

      {/* ── 11b. Special Video Section ── */}
      <motion.section
        className="relative min-h-[600px] lg:min-h-[700px] overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            src="/videos/zipscreen-action.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 via-40% to-foreground/20" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-8 py-20 lg:py-28 flex items-center min-h-[600px] lg:min-h-[700px]">
          <div className="max-w-xl">
            <p className="text-background/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Special Feature</p>
            <h2 className="text-3xl md:text-4xl font-light text-background mb-6 leading-tight">
              See ZipScreens <span className="italic font-extralight">in action</span>
            </h2>
            <p className="text-background/70 leading-relaxed mb-6">
              Watch how ZipScreen blinds transform outdoor spaces — from full sun exposure to a shaded, comfortable alfresco room in seconds. The smooth, track-guided operation ensures a flawless finish every time.
            </p>
            <Button asChild variant="premiumOutline" size="lg" className="border-background/30 text-background hover:bg-background hover:text-foreground">
              <Link to="/contact">Book a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </motion.section>

      {/* ── 12. ZipScreen as Window Awnings ── */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Window Awnings</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
            ZipScreen blinds as <span className="italic font-extralight">window awnings</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            ZipScreen blinds aren't just for pergolas—they also work as retractable window awnings for north- and west-facing windows in Melbourne, where late afternoon sun can be intense. Available in manual or motorised options, they provide shade, reduce glare, and maintain control over light and ventilation.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Tip Top Blinds' ZipScreen window awnings integrate seamlessly with any façade, with powder-coated cassettes discreetly hiding the blinds when not in use. Recessed pelmets are also available for a fully architectural look. Using advanced hardware and components, these blinds complement façade details while offering a practical, stylish solution for sun protection, tailored to suit any budget or design.
          </p>
          <Button asChild size="lg">
            <Link to="/contact">
              Get a Free Measure & Quote <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <div className="mt-10 aspect-[9/16] max-w-sm mx-auto w-full rounded-sm overflow-hidden">
            <YouTubeEmbed videoId="PLaoiJZeSfc" title="ZipScreen blinds as window awnings" />
          </div>
        </div>
      </AnimatedSection>

      {/* ── Video Carousel ── */}
      <AnimatedSection className="bg-muted/30">
        <div className="text-center mb-10">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Inspiration</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
            More ZipScreen <span className="italic font-extralight">projects</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["RNbgII3G8DE", "3ub7jlYXBr8", "PLaoiJZeSfc"].map((id) => (
            <div key={id} className="aspect-[9/16] max-w-md mx-auto w-full rounded-sm overflow-hidden">
              <YouTubeEmbed videoId={id} title="ZipScreen project showcase" />
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── 13. Commercial & Hospitality ── */}
      <AnimatedSection imageUrl={commercialHospitalityImg} imagePosition="left" caption="Commercial ZipScreen installation — hospitality venue">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Commercial Solutions</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          ZipScreen blinds for <span className="italic font-extralight">commercial & hospitality</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          ZipScreen blinds are widely used in commercial settings to enclose outdoor areas and create versatile indoor-outdoor spaces. Hospitality venues, childcare centres, retail precincts, and medical centres often seek a solution that allows these areas to be used nearly year-round despite Melbourne's temperamental weather.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          ZipScreen blinds provide a retractable wall that can be raised or lowered as needed, offering shade from the sun, protection from wind and rain, and shelter from other elements. This flexibility makes them an ideal choice for commercial spaces requiring both functionality and comfort for staff, customers, and visitors.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            { icon: Shield, label: "Weather Resistant" },
            { icon: Sun, label: "95% UV Blockout" },
            { icon: Ruler, label: "Up to 7m Width" },
            { icon: Award, label: "5 Year Warranty" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <item.icon className="h-5 w-5 text-primary/60" />
              <span className="text-sm text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── 14. Retractable Louvered Pergolas ── */}
      <AnimatedSection imageUrl={louveredPergolaImg} imagePosition="right" caption="ZipScreen blinds with retractable louvered pergola">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Louvered Pergolas</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          ZipScreen blinds for <span className="italic font-extralight">retractable louvered pergolas</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          ZipScreen blinds are an ideal addition to Tip Top Blinds' retractable louvered pergolas, creating a versatile and enclosed outdoor space. These pergolas feature blades that tilt, turn, and fully retract, allowing the roof to open completely to the sky.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Installing ZipScreen blinds between the posts adds shade, wind protection, and privacy, transforming the area into a functional outdoor room while maintaining the flexibility and openness of the retractable pergola design.
        </p>
      </AnimatedSection>

      {/* ── 15. Pleated Roman Patio Roof Pergola ── */}
      <AnimatedSection imageUrl={pleatedRomanPergolaImg} imagePosition="left" caption="Tip Top Blinds Pleated Roman Patio Roof Pergola">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Patio Roof Systems</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Pleated Roman <span className="italic font-extralight">patio roof pergola</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          The Pleated Roman Patio Roof pergola is a flagship product manufactured by TipTop Blinds in our Clayton factory. Designed as a complete outdoor solution, the system transforms an empty space into a large, fully functional pergola with a manually operated pleated roof that opens and closes with ease.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Its aluminium structure and posts provide multiple openings, making it ideal for the installation of ZipScreen blinds. These blinds turn the pergola into a standalone outdoor room, offering protection from sun, wind, and rain, and making the space usable throughout most weather conditions in Melbourne.
        </p>
        <Button asChild size="lg">
          <Link to="/contact">
            Get a Free Measure & Quote <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── More Video Inspiration ── */}
      <AnimatedSection>
        <div className="text-center mb-10">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">More Inspiration</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
            ZipScreen <span className="italic font-extralight">gallery</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["0fOIlmCR9_s", "cj0x97y7m1A", "qgVuyCcmbW0"].map((id) => (
            <div key={id} className="aspect-[9/16] max-w-md mx-auto w-full rounded-sm overflow-hidden">
              <YouTubeEmbed videoId={id} title="ZipScreen installation showcase" />
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── Testimonials ── */}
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

      {/* ── Price Guide ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Indicative Pricing</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Zipscreen Blinds <span className="italic font-extralight">Price Guide Melbourne</span>
            </h2>
            <p className="text-base text-muted-foreground mt-4 max-w-2xl mx-auto">
              Pricing for a standard 2000 × 2400 mm zipscreen blind, fully installed in Melbourne. Final quote depends on size, fabric, motorisation and headbox style.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { tier: "Manual Mesh", from: "$1,200", desc: "Crank-operated, standard mesh fabric, open headbox. Ideal for pergolas." },
              { tier: "Motorised Mesh", from: "$1,800", desc: "Somfy or Acmeda motor, remote control, hooded headbox. Most popular." },
              { tier: "Motorised PVC + Cassette", from: "$2,400+", desc: "Crystal-clear PVC, fully-enclosed cassette, smart-home ready." },
            ].map((plan) => (
              <div key={plan.tier} className="bg-background p-8 border border-border">
                <p className="text-xs uppercase tracking-[0.25em] text-primary/50 mb-2">{plan.tier}</p>
                <p className="text-3xl font-light text-primary mb-3">From {plan.from}</p>
                <p className="text-sm text-muted-foreground">{plan.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-center text-muted-foreground mt-6">
            Prices include free measure and professional installation across Melbourne metro. GST inclusive.
          </p>
        </div>
      </AnimatedSection>

      {/* ── Comparison ── */}
      <AnimatedSection>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Compare Options</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Zipscreen vs Ziptrak vs <span className="italic font-extralight">Café Blinds</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border border-border text-sm">
              <thead>
                <tr className="bg-secondary/40">
                  <th className="text-left p-4 font-light text-primary/70 uppercase tracking-wider text-xs">Feature</th>
                  <th className="text-left p-4 font-light text-primary uppercase tracking-wider text-xs">Zipscreen</th>
                  <th className="text-left p-4 font-light text-primary/70 uppercase tracking-wider text-xs">Ziptrak</th>
                  <th className="text-left p-4 font-light text-primary/70 uppercase tracking-wider text-xs">Café Blinds</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ["Wind rating", "Up to 100 km/h", "Up to 75 km/h", "Low (clip-only)"],
                  ["Channel-guided", "Yes — full zip seal", "Yes — slide track", "No"],
                  ["Insect seal", "Excellent", "Good", "Poor"],
                  ["Max width", "5.8 m (Extreme: 7 m)", "5.5 m", "4 m"],
                  ["Motorisation", "Yes (Somfy / Acmeda)", "Optional", "Rare"],
                  ["Best for", "Alfresco, pergola, exposed", "Verandahs", "Budget enclosure"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border">
                    {row.map((cell, i) => (
                      <td key={i} className={`p-4 ${i === 1 ? "text-primary font-medium" : ""}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AnimatedSection>

      {/* ── Installation Timeline ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">What To Expect</p>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Installation <span className="italic font-extralight">Timeline</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Free Measure", time: "Day 1", desc: "On-site consultation across Melbourne — no obligation." },
              { step: "02", title: "Quote", time: "24–48 hours", desc: "Detailed written quote with fabric and motor options." },
              { step: "03", title: "Manufacture", time: "2–4 weeks", desc: "Custom-built to spec by our trusted Australian suppliers." },
              { step: "04", title: "Installation", time: "½ day", desc: "Professional installation by our in-house team." },
            ].map((s) => (
              <div key={s.step} className="bg-background p-6 border border-border">
                <p className="text-xs uppercase tracking-[0.25em] text-primary/40 mb-3">{s.step}</p>
                <p className="text-lg text-primary font-light mb-1">{s.title}</p>
                <p className="text-xs uppercase tracking-wider text-primary/60 mb-3">{s.time}</p>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── Areas We Install ── */}
      <AnimatedSection>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Local Coverage</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight mb-6">
            Zipscreen Blinds Installed Across <span className="italic font-extralight">Melbourne</span>
          </h2>
          <p className="text-base text-muted-foreground mb-8 max-w-2xl mx-auto">
            From Port Phillip Bay to the Mornington Peninsula and the inner-east — our installers cover all of Melbourne metro. Showroom in Clayton, VIC.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Hawthorn", "Kew", "Brighton", "Glen Waverley", "Toorak", "Caulfield",
              "Mt Eliza", "Malvern", "Camberwell", "Balwyn", "South Yarra", "St Kilda",
              "Bentleigh", "Mount Waverley", "Chadstone", "Highett", "Cheltenham", "Clayton",
            ].map((suburb) => (
              <span key={suburb} className="px-4 py-2 border border-border text-xs uppercase tracking-[0.2em] text-primary/70">
                {suburb}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="default" size="lg" className="bg-primary text-primary-foreground tracking-[0.25em] uppercase font-medium text-xs px-8">
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary/30 text-primary tracking-[0.25em] uppercase font-medium text-xs px-8">
              <Link to="/showroom">Visit Showroom</Link>
            </Button>
          </div>

          {/* Internal links for SEO */}
          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-xs uppercase tracking-[0.25em] text-primary/50 mb-4">Related Outdoor Solutions</p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              <Link to="/products/outdoor/zipscreens" className="text-primary/70 hover:text-primary underline-offset-4 hover:underline">Alfresco Zip Screens</Link>
              <Link to="/products/outdoor/external-venetians" className="text-primary/70 hover:text-primary underline-offset-4 hover:underline">External Venetians</Link>
              <Link to="/products/outdoor/external-roof-systems" className="text-primary/70 hover:text-primary underline-offset-4 hover:underline">External Roof Systems</Link>
              <Link to="/products/awnings/folding-arm-awnings" className="text-primary/70 hover:text-primary underline-offset-4 hover:underline">Folding Arm Awnings</Link>
              <Link to="/products/motorisation/motorised-outdoor-blinds" className="text-primary/70 hover:text-primary underline-offset-4 hover:underline">Motorised Outdoor Blinds</Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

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
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left">Are ziptrak blinds expensive?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Ziptrak, e-zip and Zipscreen blinds start at approximately $1,000 for a blind that is 2000mm wide by 2100mm drop. The price rises if you require a larger blind, add motorisation, choose a clear PVC fabric or add a cassette to enclose the fabric roll and protect it from the elements. While one Zipscreen is not expensive, people often require more than one alfresco blind to enclose a large patio space.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">Are ziptrak blinds good?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Ziptrak, Zipscreen and e-zip pergola and alfresco awnings are an outstanding product that adds practical luxury to outdoor patios, pergolas and balconies with existing structures that can be enclosed to shield the space from the elements. They add luxury at an affordable price point.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">How much do ziptrak blinds cost?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Prices depend on size, method of operation, fabric and hood type. A standard mesh fabric, manually operated Zipscreen blind with no pelmet box at approximately 2000mm width and 2400mm drop will cost approximately $1,200. Contact us for a personalised quote.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">How are ziptrak blinds installed?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Zipscreen and Ziptrak blinds require installation of the blind, side channels and pelmet that encloses the fabric roll. Motorised versions require an electrician to connect them to power. Tiptop Blinds offers complimentary measure, quote and installation on all outdoor shade products.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">What fabrics are available for zip screens?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Zip screens are available in mesh fabric providing 95% UV blockout, clear PVC for superior wind and rain protection, and a range of colours and transparencies. A mesh fabric with 90% openness is also available for those wanting superior visibility through their pergola blinds.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left">What is the maximum size for zip screens?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Standard zip screens are available in up to 5.8m width. For wider openings, the Zipscreen Extreme system accommodates up to 7m width and 4m height, suitable for most alfresco and commercial spaces.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger className="text-left">Can ZipScreen blinds be motorised?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, ZipScreen blinds can be fully motorised with Somfy, Acmeda or Bekker motors. They can be operated via remote control or integrated with a smart home hub for effortless control from any device. Since the blinds are manufactured in our Clayton factory, we have full control over the motor options and installation.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger className="text-left">Are clear PVC ZipScreen blinds available?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, clear PVC ZipScreen blinds provide wind and rain protection without compromising visibility. They are ideal for south-facing areas, cafés, and spaces where uninterrupted views of gardens, pools, or coastal scenery are a priority. They often complement mesh ZipScreen blinds on sun-facing sides.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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
            Visit our Clayton showroom to experience our full range of ZipScreen blinds, or book a complimentary in-home consultation with our outdoor living specialists.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" onClick={openCalendly}>Visit Showroom</Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary">
              <Link to="/contact">Book Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
      <CalendlyDialog />
      <AwningsOfferPopup triggerDelay={3000} />
    </Layout>
  );
};

export default ZipScreensPage;
