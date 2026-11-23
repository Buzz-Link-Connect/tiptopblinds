import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Truck, Layers, Moon, Thermometer, Volume2, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { getFeaturedTestimonials } from "@/data/testimonials";

// Images
import heroBannerDesktop from "@/assets/double-curtains/hero-banner-new-desktop.jpg?responsive";
import heroBannerMobile from "@/assets/double-curtains/hero-banner-new-mobile.jpg?responsive";
import blockoutLiningTips from "@/assets/double-curtains/blockout-lining-tips.jpg";
import blockoutLiningStkilda from "@/assets/double-curtains/blockout-lining-stkilda.jpg";
import contemporaryHero from "@/assets/double-curtains/contemporary-hero.webp";
import block1bDesktop from "@/assets/double-curtains/block1b-desktop.jpg";
import block1bMobile from "@/assets/double-curtains/block1b-mobile.jpg";
import block2New from "@/assets/double-curtains/block2-new.jpg";
import block3New1 from "@/assets/double-curtains/block3-new-1.jpg";
import block3New2 from "@/assets/double-curtains/block3-new-2.jpg";
import blockoutFront1 from "@/assets/double-curtains/blockout-front-1.jpg";
import blockoutFront2 from "@/assets/double-curtains/blockout-front-2.jpg";
import facade1 from "@/assets/double-curtains/facade-1.jpg";
import facade2New from "@/assets/double-curtains/facade-2-new.jpg";
import curvedTracks1 from "@/assets/double-curtains/curved-tracks-1.jpg";
import curvedTracks2 from "@/assets/double-curtains/curved-tracks-2.jpg";
import motorised1 from "@/assets/double-curtains/motorised-1.jpg";
import motorised2 from "@/assets/double-curtains/motorised-2.jpg";
import fussySleeperNew from "@/assets/double-curtains/fussy-sleeper-new.jpg";
import shuttersBehind1 from "@/assets/double-curtains/shutters-behind-1.jpg";
import shuttersBehind2 from "@/assets/double-curtains/shutters-behind-2.jpg";
import angled1 from "@/assets/double-curtains/angled-1.jpg";
import angled2 from "@/assets/double-curtains/angled-2.jpg";
import lined1 from "@/assets/double-curtains/lined-1.jpg";
import lined2 from "@/assets/double-curtains/lined-2.jpg";
import block10b from "@/assets/double-curtains/block10b.jpg";
import velvet1 from "@/assets/double-curtains/velvet-1.jpg";
import velvet2 from "@/assets/double-curtains/velvet-2.jpg";
import stackbackCorrect from "@/assets/double-curtains/stackback-correct.jpg";
import stackback2 from "@/assets/double-curtains/stackback-2.jpg";
import thermalInsulation from "@/assets/double-curtains/thermal-insulation.jpg";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";

// Premium animated section component with parallax
const AnimatedSection = ({
  children,
  className = "",
  imageUrl,
  imagePosition = "right",
  overlayText = false,
  caption,
  imageObjectPosition,
}: {
  children: React.ReactNode;
  className?: string;
  imageUrl?: string;
  imagePosition?: "left" | "right";
  overlayText?: boolean;
  caption?: string;
  imageObjectPosition?: string;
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
                <motion.img
                  src={imageUrl}
                  alt={contentImageAlt(imageUrl, "Double curtains", caption)}
                  className="w-full h-full object-cover"
                  style={{ scale, objectPosition: imageObjectPosition }}
                />
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img
                  src={imageUrl}
                  alt={contentImageAlt(imageUrl, "Double curtains", caption)}
                  className="w-full h-full object-cover"
                  style={{ scale, objectPosition: imageObjectPosition }}
                />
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

// Dual image section — both images on the SAME horizontal line (no offset), with optional per-image object-position
const DualImageSection = ({
  children,
  image1,
  image2,
  imagePosition = "right",
  caption,
  className = "",
  image1ObjectPosition,
  image2ObjectPosition,
}: {
  children: React.ReactNode;
  image1: string;
  image2: string;
  imagePosition?: "left" | "right";
  caption?: string;
  className?: string;
  image1ObjectPosition?: string;
  image2ObjectPosition?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -20]);

  const imageBlock = (
    <div className="grid grid-cols-2 gap-4 items-start">
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y: y1 }}>
        <img loading="lazy" decoding="async"
          src={image1}
          alt={contentImageAlt(image1, "Double curtains")}
          className="w-full h-full object-cover"
          style={{ objectPosition: image1ObjectPosition }}
        />
      </motion.div>
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y: y1 }}>
        <img loading="lazy" decoding="async"
          src={image2}
          alt={contentImageAlt(image2, "Double curtains")}
          className="w-full h-full object-cover"
          style={{ objectPosition: image2ObjectPosition }}
        />
      </motion.div>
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
      <div className="container mx-auto px-6 lg:px-8 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center overflow-hidden">
          {imagePosition === "left" && imageBlock}
          <div>{children}</div>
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

// Vertical YouTube Short embed (9:16, max-width 400px centered)
const VerticalShort = ({ videoId, title }: { videoId: string; title: string }) => (
  <div className="mx-auto w-full max-w-[400px]">
    <div className="relative w-full overflow-hidden rounded-sm bg-secondary/30" style={{ paddingBottom: "177.78%" }}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&playsinline=1`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  </div>
);

const doubleCurtainsJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Curtains", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Double Curtains", "item": "https://tiptopblinds.com.au/products/curtains/double-curtains" }] }, { "@type": "Product", "name": "Double Curtains Melbourne", "description": "Premium double curtains combining sheer and blockout layers. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tiptop Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "400", "highPrice": "1800" }, "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" } }] };

const DoubleCurtainsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("curtains");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Double curtains combining sheer & blockout layers for Melbourne homes. Complete light control & privacy. Custom made. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Double Curtains Melbourne | Sheer & Blockout | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Double curtains combining sheer & blockout layers for Melbourne homes. Complete light control & privacy. Custom made. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/curtains/double-curtains");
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
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(doubleCurtainsJsonLd) }} />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <picture className="block w-full h-full">
            <source media="(min-width: 768px)" type="image/webp" sizes="100vw" srcSet={heroBannerDesktop.sources.webp} />
            <source type="image/webp" sizes="100vw" srcSet={heroBannerMobile.sources.webp} />
            <img loading="eager" fetchPriority="high" decoding="async" src={heroBannerMobile.img.src} width={heroBannerMobile.img.w} height={heroBannerMobile.img.h} alt="Premium double curtains in a modern Melbourne home" className="w-full h-full object-cover" />
          </picture>
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Double Curtains
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── INTRO VIDEO ROW (3 videos, 16:9) ── */}
      <section className="section-padding-sm bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">Double Curtain Installations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <YouTubeEmbed videoId="7XnG9A2z7Xw" title="Double Curtains Installation 1" />
            <YouTubeEmbed videoId="BX3d9TiQjPU" title="Double Curtains Installation 2" />
            <YouTubeEmbed videoId="PKtqGdIZrPU" title="Double Curtains Installation 3" />
          </div>
        </div>
      </section>

      {/* ── BLOCK 1: CONTEMPORARY DOUBLE CURTAINS ── */}
      <AnimatedSection
        imageUrl={contemporaryHero}
        imagePosition="left"
        caption="Double Curtains • Mount Eliza Project"
      >
        <span className="label-uppercase block mb-4">Modern Layering</span>
        <h2 className="heading-section text-foreground mb-6">
          Contemporary <em className="italic">Double Curtains</em>
        </h2>
        <p className="text-body mb-6">
          Double curtains today are all about pairing performance with style. At Tiptop Blinds, our modern double curtain setup features two layers on separate tracks: a sheer curtain at the front and a blockout curtain (also called a lining) behind. This is a fresh take on layering that wasn't commonly seen just five or seven years ago.
        </p>
        <p className="text-body mb-6">
          The sheer, typically made in a wave-fold or S-fold heading, remains the star — light, elegant, and consistent with the home's design. The blockout curtain behind it is made from a three-pass lining fabric that's cost-effective and designed to block out light, stacking back neatly and almost disappearing behind the sheer.
        </p>
        <p className="text-body mb-6">
          Compared to the common pairing of sheer curtains with blockout roller blinds, this setup offers improved room darkening. Installed wall to wall and ceiling to floor, the blockout curtain drapes softly, reducing light entry and enhancing comfort.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 1B: SHEERS IN FRONT, BLOCKOUTS BEHIND ── */}
      <section className="section-padding bg-secondary/30 overflow-hidden">
        <div className="container mx-auto px-0 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]">
              {/* Mobile image */}
              <img loading="lazy" decoding="async"
                src={block1bMobile}
                alt="Sheer curtains layered in front of blockout linings"
                className="w-full h-full object-cover md:hidden"
              />
              {/* Desktop image (kept horizontal — object-cover within container) */}
              <img loading="lazy" decoding="async"
                src={block1bDesktop}
                alt="Sheer curtains layered in front of blockout linings"
                className="hidden md:block w-full h-full object-cover"
              />
            </div>
            <div className="px-6 lg:px-0">
              <span className="label-uppercase block mb-4">Modern Layering</span>
              <h2 className="heading-section text-foreground mb-6">
                Sheers in Front, <em className="italic">Blockouts Behind</em> (closer to the window)
              </h2>
              <p className="text-body mb-6">
                In this modern double curtain setup, the sheer sits at the front, always visible, while the blockout layer is installed behind it (closer to the window) on a separate track. The sheer remains drawn during the day, diffusing light, maintaining privacy, and delivering a clean, contemporary look, while the blockout stays hidden and is only used at night for room darkening, privacy, and insulation.
              </p>
              <p className="text-body mb-6">
                This approach is now widely used in contemporary homes, creating a consistent sheer aesthetic across both living areas and bedrooms. It is also more cost-effective, as the rear blockout can be a simpler lining rather than a full decorative curtain, while still performing at a high level.
              </p>
              <p className="text-body mb-6">
                Sheers are typically finished in an S-fold heading, while the blockout behind uses a pencil pleat with reduced fullness, allowing it to stack back tighter and maximise natural light. Installed wall to wall and ceiling to floor, this solution delivers a streamlined, architectural finish.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BLOCK 2: CHOOSING BLOCKOUT LININGS ── */}
      <AnimatedSection
        imageUrl={block2New}
        imagePosition="right"
        imageObjectPosition="center top"
      >
        <span className="label-uppercase block mb-4">Expert Tips</span>
        <h2 className="heading-section text-foreground mb-6">
          Tips for Choosing the Perfect <em className="italic">Blockout Lining</em>
        </h2>
        <p className="text-body mb-4">
          <strong>Colour Matching:</strong> Choose a blockout lining colour that either matches your sheer curtain to deepen its tone or select a white shade close to your wall paint. This creates a seamless, elegant look where the lining appears as a natural extension of your walls.
        </p>
        <p className="text-body mb-4">
          <strong>Heading Style:</strong> Even if your sheer curtains have the popular S-fold heading, opt for a pencil pleat on the blockout lining. This reduces fabric bulk and keeps the stackback neat and unobtrusive behind the sheer.
        </p>
        <p className="text-body mb-4">
          <strong>Motorisation:</strong> For ultimate convenience, consider motorising the blockout lining. Sheer curtains provide beautiful daytime privacy and light diffusion, while motorised blockout linings offer effortless control at night or on hot days.
        </p>
        <p className="text-body mb-4">
          <strong>Manual Operation Tip:</strong> If both your double curtains are manual, operate the sheer curtain with a flick stick and the blockout lining with a cord — avoiding the hassle of reaching behind the sheer curtain.
        </p>
      </AnimatedSection>

      {/* ── BLOCK 3 (Blockout in Front, Sheers in the Back) — text only ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-3xl mx-auto text-center">
          <span className="label-uppercase block mb-4">Alternative Layering</span>
          <h2 className="heading-section text-foreground mb-6">
            Blockout in Front, <em className="italic">Sheers in the Back</em>
          </h2>
          <p className="text-body mb-6">
            In this variation, the sheer curtain sits closest to the window — installed on the back track — while a blockout curtain is layered in front on a separate track. The sheer curtain stays drawn across the window all day, softly diffusing light, providing privacy, and adding elegance to the space.
          </p>
          <p className="text-body mb-6">
            There are two types of blockout curtains used in this setup. The more economical option is a coated blockout fabric — a single material with a three-pass backing and a finished face. Alternatively, you can choose a beautiful drapery fabric and attach it to a separate blockout lining, offering more texture, colour, and style.
          </p>
          <p className="text-body mb-6">
            This layout provides a rich, layered aesthetic and keeps the sheer curtain visible from the street at night — an elegant detail many designers and homeowners love.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          <div className="relative overflow-hidden rounded-sm aspect-[3/4]">
            <img loading="lazy" decoding="async" src={block3New1} alt="Blockout curtain layered in front of a sheer — St Kilda East" className="w-full h-full object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-sm aspect-[3/4]">
            <img loading="lazy" decoding="async" src={block3New2} alt="Blockout curtain in front, sheer behind — St Kilda East" className="w-full h-full object-cover" />
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 4: FAÇADE WINDOWS ── */}
      <DualImageSection
        image1={facade1}
        image2={facade2New}
        imagePosition="left"
        caption="Double Curtains • Façade Windows"
      >
        <span className="label-uppercase block mb-4">Street Appeal</span>
        <h2 className="heading-section text-foreground mb-6">
          Double Curtains on <em className="italic">Façade Windows</em>
        </h2>
        <p className="text-body mb-6">
          The windows on a home's façade are its architectural focal point, setting the tone for the overall aesthetic. Sheer curtains are a popular choice for these windows, creating a uniform, continuous, and elegant look visible from the street.
        </p>
        <p className="text-body mb-6">
          Whether double curtains feature a sheer in front with a blockout lining behind, or a sheer closest to the window with a blockout curtain in front, both options allow the sheer to be the daytime hero — offering privacy and soft light diffusion while enhancing visual appeal.
        </p>
        <p className="text-body mb-6">
          Double curtains bring a softer, more sophisticated look to façade windows compared to blockout roller blinds, which can sometimes detract from a home's exterior elegance. They also provide superior room darkening at night, especially for windows exposed to streetlight.
        </p>
      </DualImageSection>

      {/* ── BLOCK 5: CURVED TRACKS ── */}
      <DualImageSection
        image1={curvedTracks1}
        image2={curvedTracks2}
        imagePosition="right"
        caption="Double Curtains • Corner Windows"
        className="bg-secondary/30"
      >
        <span className="label-uppercase block mb-4">Architectural Solutions</span>
        <h2 className="heading-section text-foreground mb-6">
          Curved Tracks: Perfect for <em className="italic">Corner Windows</em>
        </h2>
        <p className="text-body mb-6">
          Double curtains are the optimal window furnishing for bedrooms, offering outstanding room darkening and privacy. One key advantage is that blockout curtains can be puddled on the floor — this soft pooling of fabric significantly reduces light leakage where windows meet the floor.
        </p>
        <p className="text-body mb-6">
          For corner windows, double curtains offer a perfect solution. They can either butt neatly into each other to fully cover both windows or be fitted on curved or bent tracks. This ensures even tricky window shapes that can't accommodate roller blinds still enjoy superior room darkening.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="text-center">
            <Moon className="w-8 h-8 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">Room Darkening</p>
          </div>
          <div className="text-center">
            <Volume2 className="w-8 h-8 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">Sound Absorption</p>
          </div>
        </div>
      </DualImageSection>

      {/* ── BLOCK 6: MOTORISED ── */}
      <DualImageSection
        image1={motorised1}
        image2={motorised2}
        imagePosition="left"
        caption="Double Curtains • Motorised Living"
        image1ObjectPosition="center 75%"
        image2ObjectPosition="center 60%"
      >
        <span className="label-uppercase block mb-4">Smart Home</span>
        <h2 className="heading-section text-foreground mb-6">
          Motorised Double Curtains for <em className="italic">Effortless Living</em>
        </h2>
        <p className="text-body mb-6">
          Imagine waking up in the morning and, with the press of a button — or a simple voice command to Siri, Google Home, or even your smartwatch — the blockout curtain glides open, flooding your room with natural light. At night, the same effortless control allows you to close the blockout layer for privacy and restful sleep.
        </p>
        <p className="text-body mb-6">
          While motorising both layers is the ultimate luxury, some choose to motorise only the blockout curtain, since sheers usually remain drawn for daytime privacy. This approach balances cost and practicality, with motorisation starting from $700 per curtain.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds, we use industry-leading Acmeda and Somfy motors, ensuring reliability, smart home integration, and timer options. Timed operation also improves energy efficiency by closing curtains when the sun is strongest.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Explore Motorised Solutions
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 7: FUSSY SLEEPER (full-width landscape image) ── */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="label-uppercase block mb-4">Ultimate Comfort</span>
            <h2 className="heading-section text-foreground mb-6">
              Double Curtains for the Fussy <em className="italic">Sleeper's Bedroom</em>
            </h2>
            <p className="text-body mb-6">
              For fussy sleepers, nothing compares to double curtains as the ultimate bedroom window treatment. Unlike the common pairing of sheer curtains with blockout roller blinds — where light often seeps in around the blind's edges — double curtains provide superior coverage.
            </p>
            <p className="text-body mb-6">
              Blockout linings are made wall-to-wall and ceiling-to-floor in soft, draping fabrics that extend far beyond the window, helping to eliminate even the smallest light leaks. For super fussy sleepers, we recommend allowing the blockout lining to slightly puddle so no light escapes beneath the hem.
            </p>
            <p className="text-body mb-6">
              In Melbourne homes, the most popular design trend is a sheer S-fold curtain on the front track with a blockout lining on the track behind — delivering a minimalist aesthetic that's also cost-effective.
            </p>
          </div>
          <div className="w-full overflow-hidden rounded-sm">
            <img loading="lazy" decoding="async"
              src={fussySleeperNew}
              alt="Wall-to-wall double curtains in a Melbourne bedroom"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── VERTICAL SHORTS (2 videos) ── */}
      <section className="section-padding-sm bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">Watch in Detail</span>
            <h2 className="heading-subsection text-foreground">Double Curtains in Action</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start max-w-4xl mx-auto">
            <VerticalShort videoId="fkSUt5-fEbc" title="Double Curtains Short 1" />
            <VerticalShort videoId="IbbirarHljg" title="Double Curtains Short 2" />
          </div>
        </div>
      </section>

      {/* ── BLOCK 8: SHUTTERS OR ROLLERS BEHIND ── */}
      <DualImageSection
        image1={shuttersBehind1}
        image2={shuttersBehind2}
        imagePosition="right"
        caption="Double Curtains • Classic Styling"
        className="bg-secondary/30"
      >
        <span className="label-uppercase block mb-4">Traditional Elegance</span>
        <h2 className="heading-section text-foreground mb-6">
          Shutters or Rollers Behind the <em className="italic">Blockout Curtain</em>
        </h2>
        <p className="text-body mb-6">
          In more traditional and classic home designs, blockout curtains — also known as drapes — create a timeless aesthetic with a more significant, elegant window furnishing that softly frames the window. During the day, they stack beautifully to one or both sides, exposing the window and showcasing plush fabric.
        </p>
        <p className="text-body mb-6">
          To add daytime privacy, reduce UV damage, and improve thermal performance, we recommend pairing blockout curtains with either plantation shutters or sunscreen roller blinds. Plantation shutters offer architectural character, ideal for period and classic homes.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds, we offer a wide range of solid fabrics for blockout curtains in many colours and textures — these curtains can be ceiling mounted or hung on decorative rods with finials and styled with S-fold, wave-fold, or pinch pleat headings.
        </p>
      </DualImageSection>

      {/* ── BLOCK 9: ANGLED & CATHEDRAL WINDOWS ── */}
      <DualImageSection
        image1={angled1}
        image2={angled2}
        imagePosition="left"
        caption="Double Curtains • Cathedral Windows"
      >
        <span className="label-uppercase block mb-4">Specialist Solutions</span>
        <h2 className="heading-section text-foreground mb-6">
          Double Curtains for Angled and <em className="italic">Cathedral Windows</em>
        </h2>
        <p className="text-body mb-6">
          Raked ceilings and cathedral-style designs with apex or gable windows are increasingly popular in Melbourne homes. These angled windows are stunning architectural features but can be challenging to furnish. At Tiptop Blinds, we specialise in tailored solutions.
        </p>
        <p className="text-body mb-6">
          When curtains are installed on an angle, they are fixed in place, making this approach suitable for angled or triangular windows that do not open. In bedrooms, we recommend double curtains where the blockout layer can be pulled back with a tie-back during the day, while the sheer curtain remains across the window for soft, filtered light and daytime privacy.
        </p>
        <p className="text-body mb-6">
          Another solution is installing horizontal double curtains across the rectangular window below and using custom-shaped plantation shutters for the triangular window above.
        </p>
      </DualImageSection>

      {/* ── BLOCK 10: LINED CURTAINS ── */}
      <DualImageSection
        image1={lined1}
        image2={lined2}
        imagePosition="right"
        caption="Double Curtains • Lined Fabrics"
        className="bg-secondary/30"
      >
        <span className="label-uppercase block mb-4">Versatile Design</span>
        <h2 className="heading-section text-foreground mb-6">
          Lined Curtains for Beauty, Function <em className="italic">and Versatility</em>
        </h2>
        <p className="text-body mb-6">
          Lined curtains are a timeless choice that combine style with practicality. They are made by attaching a sheer, semi-transparent, or solid fabric to a blockout lining — often called three-pass lining — to create a curtain that delivers complete room darkening and privacy.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds, we love the growing Melbourne trend of lining sheer fabrics such as linens or linen blends to achieve the softness of a sheer with the performance of a blockout. This allows homeowners to use the same sheer fabric throughout their house — remaining sheer in some rooms and transformed into a blockout curtain where required.
        </p>
        <p className="text-body mb-6">
          Whether just above the floor, gently kissing it, or puddling in soft luxurious folds, they look stunning in S-fold, pencil pleat, or pinch pleat headings on ceiling-mounted minimalist tracks or decorative rods with rings and finials.
        </p>
      </DualImageSection>

      {/* ── BLOCK 10B: LINED SHEER CURTAINS FOR A SEAMLESS FINISH ── */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="label-uppercase block mb-4">Cohesive Aesthetic</span>
            <h2 className="heading-section text-foreground mb-6">
              Lined Sheer Curtains for a <em className="italic">Seamless Finish</em>
            </h2>
            <p className="text-body mb-6">
              When sheer curtains are used throughout open-plan living areas and bedrooms, maintaining that same look in every room is key to a cohesive design. In spaces where privacy is already achieved—such as with fluted glass or naturally private rooms—a full double curtain system isn't always necessary.
            </p>
            <p className="text-body mb-6">
              Instead, the same sheer fabric can be lined with a blockout backing, transforming it into a single curtain that delivers nighttime privacy and room darkening. This allows one track, one curtain, and one consistent fabric throughout the home—keeping the aesthetic uniform while still meeting functional needs where required.
            </p>
          </div>
          <div className="w-full overflow-hidden rounded-sm">
            <img loading="lazy" decoding="async"
              src={block10b}
              alt="Lined sheer curtains delivering a seamless finish — Telford project"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── BLOCK 11: VELVET CURTAINS ── */}
      <DualImageSection
        image1={velvet1}
        image2={velvet2}
        imagePosition="left"
        caption="Double Curtains • Velvet Collection"
        className="bg-secondary/30"
      >
        <span className="label-uppercase block mb-4">Designer Luxury</span>
        <h2 className="heading-section text-foreground mb-6">
          Velvet Curtains for <em className="italic">Timeless Luxury</em>
        </h2>
        <p className="text-body mb-6">
          Velvet curtains remain one of the most timeless and sophisticated choices in interior design, instantly adding a sense of drama, richness, and luxury to any space. The plush texture and depth of colour found only in velvet fabrics create an atmosphere of elegance that few other materials can match.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds, we love working with velvet and offer an extensive collection in a variety of textures, tones, and finishes from leading suppliers such as Mokum, Warwick, Zepel, and Nettex. Whether styled with pinch pleat, pencil pleat, or S-fold headings, velvet curtains look stunning.
        </p>
        <p className="text-body mb-6">
          Velvet is especially popular in home theatres, where full-length, puddled curtains provide ultimate light blocking and sound absorption. Best of all, not all velvets come at designer prices — many options are surprisingly affordable, delivering elegance without the extravagance.
        </p>
      </DualImageSection>

      {/* ── BLOCK 12: STACKBACK ── */}
      <DualImageSection
        image1={stackbackCorrect}
        image2={stackback2}
        imagePosition="right"
        caption="Double Curtains • Stackback Design"
      >
        <span className="label-uppercase block mb-4">Technical Detail</span>
        <h2 className="heading-section text-foreground mb-6">
          Understanding Stackback <em className="italic">for Double Curtains</em>
        </h2>
        <p className="text-body mb-6">
          The stackback is the section of curtain fabric that gathers at the side — or sides — of the window when the curtains are open. It determines how much of the window remains visible and where the curtains sit when drawn.
        </p>
        <p className="text-body mb-6">
          For optimal results in bedrooms, we often position the blockout lining behind the S-fold sheer on a separate track. Using a pencil pleat heading with less fabric fullness keeps the stackback neat and reduces bulk. Cord operation allows the blockout curtain to open or close without reaching behind the sheer.
        </p>
        <p className="text-body mb-6">
          Where a wall sits next to the window, we recommend stacking the blockout lining against the wall so the glass remains fully visible during the day while the sheer softly filters light.
        </p>
      </DualImageSection>

      {/* ── BLOCK 13: THERMAL INSULATION ── */}
      <AnimatedSection
        imageUrl={thermalInsulation}
        imagePosition="left"
        caption="Double Curtains • Thermal Performance"
        className="bg-secondary/30"
      >
        <span className="label-uppercase block mb-4">Energy Efficiency</span>
        <h2 className="heading-section text-foreground mb-6">
          Double Curtains for Effective <em className="italic">Thermal Insulation</em>
        </h2>
        <p className="text-body mb-6">
          Double curtains are an excellent way to improve thermal comfort in your home. Designed wall-to-wall and ceiling-to-floor, the blockout lining fabric is sized much larger than the window, creating a layer of trapped air that blocks cold drafts in winter and keeps warmth inside.
        </p>
        <p className="text-body mb-6">
          In summer, double curtains are equally effective at keeping rooms cool. The blockout curtain traps hot air between the glass and the fabric, preventing heat from entering living areas and bedrooms. This is particularly beneficial for north- and west-facing windows in Melbourne.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="text-center">
            <Thermometer className="w-8 h-8 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">Thermal Barrier</p>
          </div>
          <div className="text-center">
            <Layers className="w-8 h-8 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">Three-Pass Lining</p>
          </div>
        </div>
      </AnimatedSection>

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
              Double Curtains <em className="italic">FAQ</em>
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="q1">
              <AccordionTrigger className="text-left">
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  How can I make my living room look brighter without sacrificing privacy?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Choose sheer curtains in an S-fold heading style, in white or off-white. A very sheer, transparent fabric lets the eye travel through to outdoor views while offering privacy and still diffusing glare — making the space feel brighter, fresher, and more spacious.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger className="text-left">
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  What are the best curtains for a minimalist or coastal-style home?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                White or off-white sheer curtains in a linen blend suit both styles perfectly. In an S-fold heading, wall-to-wall and ceiling-to-floor, the transparent fabric with delicate texture and organic creasing adds softness, lightness, and a relaxed, natural feel.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger className="text-left">
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  Can you see through sheer curtains from the outside during the day?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                No, during the day, when the main light source is outside, sheer curtains block the view in. But at night, when it's dark outside and lights are on inside, sheer curtains become transparent and do not provide privacy — that's where the blockout lining comes in.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger className="text-left">
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  How do you properly layer sheer curtains with blockout curtains?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                There are three ways: first, blockout roller blinds on the window with sheer curtains wall-to-wall; second, two curtain tracks with sheer curtains in front and blockout (lining) curtains behind; third, sheer curtains closest to the window with beautiful blockout drapes in front.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5">
              <AccordionTrigger className="text-left">
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  What is the difference between S-fold and pinch pleat curtains?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                S-fold and S-track refer to the same modern wave-like curtain heading. Pinch pleat curtains, a more classic style from the 80s and 90s, come in double or triple pleats and are still popular today in classic and traditional homes made from contemporary fabrics.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q6">
              <AccordionTrigger className="text-left">
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  What is a realistic price for double curtains for a large sliding door?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                For a three-meter-wide sliding door, expect to pay around $1,000 for S-fold sheer curtains in linen-look polyester fabric. Adding a blockout lining on a second track adds to the cost. This price from Tiptop Blinds includes an on-site measure and professional installation.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </AnimatedSection>

      {/* ── FINAL CTA ── */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section mb-4">
            Ready to Transform Your Home with <em className="italic">Double Curtains?</em>
          </h2>
          <p className="text-lg text-primary-foreground/85 mb-8 max-w-2xl mx-auto">
            Get a free measure and quote from Melbourne's most trusted curtain specialists — over 70 years of craftsmanship, factory-direct to your home.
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
      <div className="container mx-auto px-6 lg:px-8 pb-8"><p className="text-body"><Link to="/blog/layer-sheer-blockout-curtains" className="underline">How to Layer Sheer and Blockout Curtains</Link></p></div>
      <script suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How can I make my living room look brighter without sacrificing privacy?",
                acceptedAnswer: { "@type": "Answer", text: "Choose sheer curtains in an S-fold heading style, in white or off-white. A very sheer, transparent fabric lets the eye travel through to outdoor views while offering privacy and still diffusing glare." },
              },
              {
                "@type": "Question",
                name: "Can you see through sheer curtains from the outside during the day?",
                acceptedAnswer: { "@type": "Answer", text: "No, during the day, sheer curtains block the view in. But at night, when lights are on inside, sheer curtains become transparent and do not provide privacy." },
              },
              {
                "@type": "Question",
                name: "How do you properly layer sheer curtains with blockout curtains?",
                acceptedAnswer: { "@type": "Answer", text: "Three ways: blockout roller blinds with sheer curtains wall-to-wall; two curtain tracks with sheer in front and blockout behind; or sheer closest to the window with blockout drapes in front." },
              },
              {
                "@type": "Question",
                name: "What is the difference between S-fold and pinch pleat curtains?",
                acceptedAnswer: { "@type": "Answer", text: "S-fold and S-track refer to the same modern wave-like curtain heading. Pinch pleat is a more classic style with double or triple pleats." },
              },
            ],
          }),
        }}
      />
      <CalendlyDialog />
    </Layout>
  );
};

export default DoubleCurtainsPage;
