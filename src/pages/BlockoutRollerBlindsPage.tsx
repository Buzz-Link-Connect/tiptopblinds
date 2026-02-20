import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Star, Truck, ChevronLeft, ChevronRight, HelpCircle, Download, Zap } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";

// Images
import blockoutRollerBlinds from "@/assets/roller-blinds/blockout-roller-blinds.jpg";
import sunscreenRollerBlinds from "@/assets/roller-blinds/sunscreen-roller-blinds.jpg";
import motorisedRollerBlinds from "@/assets/roller-blinds/motorised-roller-blinds.jpg";
import lightFilteringRollerBlinds from "@/assets/roller-blinds/light-filtering-roller-blinds.jpg";
import showroomRollerBlinds from "@/assets/roller-blinds/showroom-roller-blinds.jpg";
import doubleRollerBlinds from "@/assets/roller-blinds/double-roller-blinds.jpg";
import duoComboSheers from "@/assets/roller-blinds/duo-combo-sheers.jpg";
import heroBannerFallback from "@/assets/roller-blinds/hero-banner.jpg";
import showroomHero from "@/assets/showroom-hero.jpg";
import foldingArmAwnings from "@/assets/showroom/folding-arm-awnings.jpg";
import rollerBlindsDisplay from "@/assets/showroom/roller-blinds-display.jpg";
import nineMetreSheer from "@/assets/showroom/nine-metre-sheer.jpg";
import skylightBlinds from "@/assets/showroom/skylight-blinds.jpg";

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
        <div className="container mx-auto px-6 lg:px-8">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            {imagePosition === "left" && (
              <motion.div
                className="relative overflow-hidden rounded-sm aspect-[3/4]"
                style={{ y }}
              >
                <motion.img
                  src={imageUrl}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ scale }}
                />
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Blockout Roller Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div>{children}</div>
            {imagePosition === "right" && (
              <motion.div
                className="relative overflow-hidden rounded-sm aspect-[3/4]"
                style={{ y }}
              >
                <motion.img
                  src={imageUrl}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ scale }}
                />
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Blockout Roller Blinds • Melbourne Project"}</p>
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

// Video embed component
const VideoSection = ({
  videoId,
  title,
  className = "",
}: {
  videoId: string;
  title: string;
  className?: string;
}) => (
  <div className={`relative aspect-video rounded-sm overflow-hidden group ${className}`}>
    <iframe
      src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
      title={title}
      className="absolute inset-0 w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </div>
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
          <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
          <span className="text-sm text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
    {downloadLabel && downloadUrl && (
      <a
        href={downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm text-accent hover:underline font-medium mt-2"
      >
        <Download className="w-4 h-4" />
        {downloadLabel}
      </a>
    )}
  </div>
);

const blockoutVideos = [
  { videoId: "xbcvNk9WPOQ", title: "Harry & Tash from The Block Visit Tiptop Blinds" },
  { videoId: "incQLIN5aJ0", title: "Nicole from Liberty Interiors Sources Window Furnishings" },
  { videoId: "fQRKdxWM33Q", title: "Blockout Roller Blinds Installation" },
  { videoId: "rVfy5gXgwIA", title: "Smart Home Roller Blinds" },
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
          {blockoutVideos.map((video) => (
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

const BlockoutRollerBlindsPage = () => {
  const testimonials = getFeaturedTestimonials("blinds");
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <Layout>
      {/* SEO */}
      <title>Blockout Roller Blinds Melbourne | Factory-Direct Prices | Tiptop Blinds</title>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-[90vh] flex flex-col overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          <img
            src={blockoutRollerBlinds}
            alt="Premium blockout roller blinds in a modern Melbourne bedroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        </motion.div>

        {/* Main hero content - centered */}
        <motion.div
          className="container relative z-10 mx-auto px-6 lg:px-8 flex-1 flex items-center"
          style={{ opacity: heroOpacity }}
        >
          <div className="max-w-2xl">
            <motion.span
              className="inline-block bg-accent/90 text-accent-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              100% Light Blockout
            </motion.span>

            <motion.h1
              className="heading-display text-primary-foreground mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Total Darkness. Total Privacy.
            </motion.h1>

            <motion.p
              className="text-xl text-primary-foreground/85 mb-8 max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              Factory-made blockout roller blinds that eliminate every ray of light — measured, manufactured, and installed by our Melbourne team.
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
                <Link to="/contact">
                  <MapPin className="w-5 h-5 mr-2" />
                  Visit Our Showroom
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom feature strip */}
        <motion.div
          className="relative z-10 bg-black/60 backdrop-blur-md border-t border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
        >
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              <div className="flex items-center gap-3 py-5 px-4">
                <Shield className="w-5 h-5 text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-primary-foreground">5 Year Warranty</p>
                  <p className="text-xs text-primary-foreground/60">On all installations</p>
                </div>
              </div>
              <div className="flex items-center gap-3 py-5 px-4">
                <Truck className="w-5 h-5 text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-primary-foreground">Free Installation</p>
                  <p className="text-xs text-primary-foreground/60">Measure, make & install</p>
                </div>
              </div>
              <div className="flex items-center gap-3 py-5 px-4">
                <Award className="w-5 h-5 text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-primary-foreground">Australian Made</p>
                  <p className="text-xs text-primary-foreground/60">Clayton factory since 1956</p>
                </div>
              </div>
              <div className="flex items-center gap-3 py-5 px-4">
                <Zap className="w-5 h-5 text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-primary-foreground">Motorisation</p>
                  <p className="text-xs text-primary-foreground/60">From $120 per blind</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── VIDEO CAROUSEL ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">Blockout Roller Blind Installations</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* ── BLOCK 1: FACTORY-DIRECT BLOCKOUT ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl={showroomRollerBlinds}
        imagePosition="right"
        caption="Blockout Roller Blinds • Ercildoune Project"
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
      </AnimatedSection>

      {/* ── BLOCK 2: DESIGNER BLOCKOUT FABRICS ── */}
      <AnimatedSection
        imageUrl={motorisedRollerBlinds}
        imagePosition="left"
        className="bg-secondary"
        caption="Designer Blockout Roller Blinds • Mount Eliza"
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
          downloadUrl="https://shawblindfabrics.com/linesque-blackout"
        />
        <Button asChild variant="premiumOutline">
          <Link to="/contact">
            Book a Free Consultation
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 3: MOTORISED BLOCKOUT BLINDS ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Smart Home Ready</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Motorised Blockout Blinds – <em className="italic">Effortless Luxury</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Experience the ease and luxury of motorised blockout roller blinds, where a single press of a button provides complete darkness and privacy. Designed for convenience and modern living, they transform daily routines, allowing you to control light with absolute simplicity.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Motorised blinds also offer significant energy efficiency benefits. They can be programmed to adjust throughout the day, reducing heat in summer and retaining warmth in winter, helping lower energy consumption and bills.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8">
                All blockout roller blinds can be fitted with hardwired or battery-operated motors, and existing blinds can be retrofitted with motors. A smart hub can also be added to connect your blinds to smart devices, allowing control via home automation systems, voice assistants, smartwatches, and smartphones.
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
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-primary-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://alfrescoblindsco.com.au/wp-content/uploads/2020/04/Download-Rollease-Acmeda-Automate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-accent hover:underline font-medium mt-2"
                >
                  <Download className="w-4 h-4" />
                  Download Acmeda Automate Brochure
                </a>
              </div>
              <Button asChild variant="brass" size="lg">
                <Link to="/contact">
                  Learn About Motorisation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div>
              <VideoSection videoId="rVfy5gXgwIA" title="Motorised Blockout Roller Blinds Melbourne" />
              <div className="flex items-center justify-center gap-8 mt-6 text-primary-foreground/80">
                <div className="text-center">
                  <p className="text-3xl font-serif font-medium text-accent">500+</p>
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
      <DualImageSection
        image1={doubleRollerBlinds}
        image2={sunscreenRollerBlinds}
        imagePosition="right"
        caption="Double Roller Blinds • Regent Street"
      >
        <span className="label-uppercase block mb-4">Day & Night Dual Functionality</span>
        <h2 className="heading-section text-foreground mb-6">
          Double Roller Blinds – <em className="italic">Pair Blockout with Sunscreen</em>
        </h2>
        <p className="text-body mb-6">
          Our blockout roller blinds are often paired with sunscreen blinds to create double roller blinds, offering the perfect combination of daytime light filtering and privacy, plus nighttime blockout. The unique bracket system allows both blinds to be installed on the same bracket for seamless operation.
        </p>
        <p className="text-body mb-8">
          Tiptop Blinds offers hundreds of fabric options, from wipeable PVC and vinyl for bathrooms and wet areas to textured and woven fabrics in whites, neutrals, and earthy tones. Our flagship wrapped bottom rail wraps the fabric around the rail for a neat, sophisticated finish — view this craftsmanship on a factory tour at our Clayton showroom. For added convenience, double roller blinds can also be motorised.
        </p>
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
          <Link to="/contact">
            Explore Double Roller Options
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </DualImageSection>

      {/* ── SECOND VIDEO SECTION ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">More Inspiration</span>
            <h2 className="heading-subsection text-foreground">Blockout Roller Blind Projects & Ideas</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <VideoSection videoId="uyq1jJS0vvU" title="Blockout Roller Blinds Project Showcase" />
            <VideoSection videoId="ioBiDX8-PDw" title="Blockout Roller Blinds Before & After" />
          </div>
        </div>
      </section>

      {/* ── BLOCK 5: BEDROOM BLOCKOUT ── */}
      <AnimatedSection
        imageUrl={lightFilteringRollerBlinds}
        imagePosition="right"
        caption="Bedroom Blockout Roller Blinds • Toorak"
      >
        <span className="label-uppercase block mb-4">Sleep Better</span>
        <h2 className="heading-section text-foreground mb-6">
          Bedroom Blockout Roller Blinds – <em className="italic">Complete Darkness for Better Sleep</em>
        </h2>
        <p className="text-body mb-6">
          A good night's sleep starts with complete darkness. Our blockout roller blinds are specifically designed to eliminate all light from entering your bedroom, creating the optimal sleep environment. Whether it's early morning sun, street lights, or neighbouring house lights, blockout roller blinds ensure your room stays dark.
        </p>
        <p className="text-body mb-6">
          For families with young children, blockout roller blinds are essential for daytime naps and early bedtimes during summer. Combined with motorisation, you can program your blinds to lower automatically at bedtime and rise gently in the morning, creating a healthy sleep routine for the whole family.
        </p>
        <p className="text-body mb-8">
          For maximum light blockage, we recommend face-fitting your blockout roller blinds to the wall or ceiling rather than inside the window reveal, as this covers more of the light gaps around the window frame.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection imageUrl={showroomHero} overlayText={true}>
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            See Our Blockout Roller Blind Display at the Clayton Showroom
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            The showroom's roller blind display showcases the latest collection of blockout fabrics, all finished with our flagship fabric-wrapped base rail. Visitors can explore thousands of fabrics, experiencing textures, colours, and transparency levels firsthand to find the perfect blinds for any interior.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="brass" size="lg">
              <Link to="/contact">
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 6: THE PERFECT DUO ── */}
      <DualImageSection
        image1={duoComboSheers}
        image2={blockoutRollerBlinds}
        imagePosition="right"
        caption="Blockout Roller Blinds & Sheer Curtains • Berwick"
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
      </DualImageSection>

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
            <p className="text-muted-foreground">Based on 500+ verified reviews</p>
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
                <AccordionTrigger className="text-left text-base">What are blockout roller blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Blockout roller blinds use a specially coated fabric that completely blocks all light from passing through, providing total privacy and darkness. They are ideal for bedrooms, nurseries, media rooms, and any space where complete light control is essential. The fabric features an acrylic backing that prevents light penetration while also providing thermal insulation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-left text-base">How much do blockout roller blinds cost?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Our factory-direct blockout roller blinds start from competitive prices that beat most DIY blind shops, because we manufacture them in our own Clayton factory. The cost depends on the window size, fabric choice (builder-range, premium, or designer), and whether you add motorisation. Contact us for a free measure and quote to get an exact price for your windows.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-left text-base">Can blockout roller blinds be motorised?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — all our blockout roller blinds can be motorised with either battery-operated motors (from $120 per blind) or hardwired motors (from $250 per blind). We organise the electrician for hardwired installations. Existing blinds can also be retrofitted with motors. Add a smart hub to control your blinds via voice assistants, smartphones, or home automation systems.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-left text-base">What is the difference between blockout and sunscreen roller blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Blockout roller blinds completely block all light, providing full privacy and darkness — ideal for bedrooms and media rooms. Sunscreen roller blinds use an open-weave mesh fabric that reduces glare and heat while maintaining outward visibility during the day. For maximum flexibility, many customers pair both as double roller blinds for day-and-night control.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger className="text-left text-base">Should blockout blinds be face-fitted or recess-fitted?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  For maximum light blockout, we recommend face-fitting your blinds to the wall or ceiling, as this covers the light gaps around the window frame. Recess fitting (inside the window reveal) gives a cleaner, more minimal look but may allow small light gaps at the edges. Our team will recommend the best option based on your window type and light blockout requirements during the free measure and quote.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger className="text-left text-base">Do you manufacture blockout roller blinds in Melbourne?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — all our blockout roller blinds are manufactured in our Clayton factory, which has been producing high-quality window furnishings for over 70 years. Manufacturing locally means faster turnaround times, better quality control, and the ability to produce custom sizes that off-the-shelf blinds can't match. Visit our Clayton showroom to see the factory and our full range of fabrics.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-7">
                <AccordionTrigger className="text-left text-base">Can I pair blockout roller blinds with sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Absolutely — this is Melbourne's most popular window furnishing combination. Blockout roller blinds are installed in the window reveal or on the architrave, while S-fold sheer curtains are installed wall-to-wall and floor-to-ceiling in front. The layered design provides complete light control at night and soft, filtered light during the day, creating a luxurious, elegant look.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* ── JSON-LD FAQ SCHEMA ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What are blockout roller blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Blockout roller blinds use a specially coated fabric that completely blocks all light from passing through, providing total privacy and darkness. They are ideal for bedrooms, nurseries, media rooms, and any space where complete light control is essential.",
                },
              },
              {
                "@type": "Question",
                name: "Can blockout roller blinds be motorised?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes — all blockout roller blinds can be motorised with battery-operated motors from $120 or hardwired motors from $250. Existing blinds can also be retrofitted with motors.",
                },
              },
              {
                "@type": "Question",
                name: "Do you manufacture blockout roller blinds in Melbourne?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes — all blockout roller blinds are manufactured in our Clayton factory, which has been producing high-quality window furnishings for over 70 years.",
                },
              },
            ],
          }),
        }}
      />

      {/* ── FINAL CTA ── */}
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
              Our experts will visit your home, measure every window, and guide you through hundreds of blockout fabric options — at no cost.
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
    </Layout>
  );
};

export default BlockoutRollerBlindsPage;
