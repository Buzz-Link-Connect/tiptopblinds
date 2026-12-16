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
import RollerTypeProjects from "@/components/roller/RollerTypeProjects";

// Reuse roller blind images for blockout content
import blockoutRollerBlinds from "@/assets/roller-blinds/blockout-roller-blinds.jpg";
import sunscreenRollerBlinds from "@/assets/roller-blinds/sunscreen-roller-blinds.jpg";
import motorisedRollerBlinds from "@/assets/roller-blinds/motorised-roller-blinds.jpg";
import lightFilteringRollerBlinds from "@/assets/roller-blinds/light-filtering-roller-blinds.jpg";
import showroomRollerBlinds from "@/assets/roller-blinds/showroom-roller-blinds.jpg";
import doubleRollerBlinds from "@/assets/roller-blinds/double-roller-blinds.jpg";
import duoComboSheers from "@/assets/roller-blinds/duo-combo-sheers.jpg";
import heroBannerFallback from "@/assets/roller-blinds/hero-banner.jpg";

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
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Blockout blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Blockout Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Blockout blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Blockout Blinds • Melbourne Project"}</p>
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
        <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Blockout blinds")} className="w-full h-full object-cover" />
      </motion.div>
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-12" style={{ y: y2 }}>
        <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Blockout blinds")} className="w-full h-full object-cover" />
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
  { videoId: "fQRKdxWM33Q", title: "Blockout Roller Blinds Installation" },
  { videoId: "uyq1jJS0vvU", title: "Roller Blinds Melbourne – Tiptop Blinds" },
  { videoId: "ioBiDX8-PDw", title: "Motorised Roller Blinds in Action" },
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

const blockoutBlindsJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Blinds", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Blockout Blinds", "item": "https://tiptopblinds.com.au/products/blinds/blockout-blinds" }] }, { "@type": "Product", "name": "Blockout Blinds Melbourne", "description": "Premium blockout roller blinds for complete light control and privacy. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tiptop Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "200", "highPrice": "900" } }] };

const BlockoutBlindsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Premium blockout roller blinds for Melbourne homes. Total darkness for bedrooms & media rooms. Custom made, professionally installed. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Blockout Roller Blinds Melbourne | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Premium blockout roller blinds for Melbourne homes. Total darkness for bedrooms & media rooms. Custom made, professionally installed. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/blinds/blockout-blinds");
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
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blockoutBlindsJsonLd) }} />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={blockoutRollerBlinds} alt="Premium blockout blinds in a modern Melbourne bedroom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Blockout Roller Blinds
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── VIDEO CAROUSEL ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">Blockout Blind Installations</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* ── BLOCK 1: BLOCKOUT BLINDS FOR PRIVACY & LIGHT CONTROL ── */}
      <AnimatedSection
        imageUrl={blockoutRollerBlinds}
        imagePosition="right"
        caption="Blockout Blinds • Privacy & Light Control"
      >
        <span className="label-uppercase block mb-4">Privacy & Light Control</span>
        <h2 className="heading-section text-foreground mb-6">
          Blockout Blinds for Privacy and <em className="italic">Light Control</em>
        </h2>
        <p className="text-body mb-6">
          Designed to block out light and provide total privacy when fully extended, blackout blinds are made from dense opaque fabrics coated with a light-blocking layer, preventing light from passing through. They are ideal for bedrooms, home theatres and windows requiring complete light control or thermal insulation.
        </p>
        <p className="text-body mb-6">
          Blockout blinds create a barrier between the window and the room, insulating the space from harsh sun, wind or drafts. Blackout roller blinds can be manually operated by chain, spring, or motorised for added luxury. They are typically installed in the window's reveal or fixed on the architrave or ceiling.
        </p>
        <p className="text-body mb-6">
          By backward rolling the fabric, the blackout blind fits closer to the window, minimising the gap through which light can enter. For those requiring superior blackout properties that completely darken the room, our <Link to="/products/blinds/roller-blinds" className="underline">roller blinds Melbourne</Link> with cassettes offer a cassette and channels that frame the blind, eliminating the gap between the roller blind and the window.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: SUPERIOR CUSTOM MADE ── */}
      <AnimatedSection
        imageUrl={showroomRollerBlinds}
        imagePosition="left"
        className="bg-secondary"
        caption="Blockout Blinds • Clayton Factory"
      >
        <span className="label-uppercase block mb-4">Established 1956</span>
        <h2 className="heading-section text-foreground mb-6">
          Superior, Custom Made <em className="italic">Blockout Blinds</em>
        </h2>
        <p className="text-body mb-6">
          Established in 1956, Tiptop Blinds is a family-owned business specialising in manufacturing high-quality blinds and outdoor shade solutions. Our dedicated facility, now located on Buckland Street in Clayton, is where we craft Australian-made blinds, curtains, and awnings, offering them to our clients at direct-from-the-manufacturer prices.
        </p>
        <p className="text-body mb-6">
          Our experienced team of consultants provides complimentary in-home consultations, where they discuss your project, offer expert advice, measure your windows, and provide a quote. In 2002, we opened our state-of-the-art showroom, situated in front of our factory, to give clients the opportunity to see, touch, and feel our extensive range of products and fabrics.
        </p>
        <p className="text-body mb-6">
          From sheer curtains to Roman blinds, blockout and sunscreen roller blinds, and plantation shutters, our full selection of window treatments is available for viewing at the Tiptop showroom. You can also book a complimentary 45-minute showroom consultation with our in-house interior designer.
        </p>
        <SpecBox
          title="Factory-Direct Blockout Blinds"
          items={[
            "Manufactured in our Clayton factory since 1956",
            "100% blockout polyester with acrylic coating",
            "Chain, spring, or motorised operation",
            "Reveal, architrave, or ceiling mounted",
            "Cassette system available for total darkness",
            "Up to 3m wide per blind",
            "5-year warranty on all products",
          ]}
        />
        <Button asChild variant="premiumOutline">
          <Link to="/showroom">
            Visit Our Showroom
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 3: DOUBLE ROLLER BLINDS ── */}
      <DualImageSection
        image1={doubleRollerBlinds}
        image2={sunscreenRollerBlinds}
        imagePosition="right"
        caption="Double Roller Blinds • Dual Functionality"
      >
        <span className="label-uppercase block mb-4">Dual Functionality</span>
        <h2 className="heading-section text-foreground mb-6">
          Double Roller Blinds – <em className="italic">Dual Functionality</em>
        </h2>
        <p className="text-body mb-6">
          Our blockout roller blinds are often paired with sunscreen blinds in a combination known as 'double roller blinds'. The unique bracket mechanism enables us to install both a blockout roller blind and a sunscreen roller blind on the same bracket, allowing you to have daytime privacy and light filtering during the day and nighttime privacy with blockout roller blinds.
        </p>
        <p className="text-body mb-6">
          At Tiptop, you can choose from hundreds of fabric options for your blockout roller blinds — from wipeable PVC and vinyl options ideal for bathrooms and wet areas, to stunning textured and woven fabrics in whites, neutrals and earthy tones. You can also choose the colour of your bracket, chain, and bottom rail, or ask about our flagship wrapped bottom rail option.
        </p>
        <p className="text-body mb-8">
          If you visit the Clayton showroom, ask for a factory tour to see how these bottom rails are wrapped on-site for a neat, sophisticated finish.
        </p>
        <SpecBox
          title="Double Roller Blind Features"
          items={[
            "Sunscreen + blockout for day and night privacy",
            "Hundreds of fabric options available",
            "Choose bracket, chain, and bottom rail colours",
            "Flagship fabric-wrapped bottom rail",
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

      {/* ── BLOCK 4: MATCHING INTERIOR DESIGN ── */}
      <AnimatedSection
        imageUrl={motorisedRollerBlinds}
        imagePosition="left"
        caption="Blockout Blinds • Interior Design Match"
      >
        <span className="label-uppercase block mb-4">Elevated Interiors</span>
        <h2 className="heading-section text-foreground mb-6">
          Blockout Blinds That Match Your <em className="italic">Interior Design</em>
        </h2>
        <p className="text-body mb-6">
          Matching the colours of your blockout blinds and interior decor is the key to achieving a cohesive aesthetic. When choosing the fabric and colour of your blockout blinds, consider the colours of the walls, joinery, carpet and furniture and ensure the blinds either blend in or work to contrast the existing decor.
        </p>
        <p className="text-body mb-6">
          Textured whites and off-white are popular choices as they blend in with common shades of paint, ensuring the blockout blinds blend in with the wall colour when rolled down. When blackout blinds are installed next to joinery or tiles in kitchens, bathrooms and living rooms, finding a roller blind fabric and colour that perfectly matches or coordinates with the materials and finishes will achieve an elevated aesthetic.
        </p>
        <p className="text-body mb-6">
          For bedroom blockout blinds, we recommend selecting patterned blockout fabrics that will complement the carpet colour. Remember, textures matter too — choose a smooth finish for a minimalist design, but go for texture if you want to add warmth and depth to the interior design.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">
            Book a Free Consultation
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 5: MOTORISATION & SHEER CURTAINS ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Upgrade Your Blockout Blinds</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Add Motorisation or a Sheer Curtain to Your <em className="italic">Blockout Blind</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                A blockout roller blind can be easily upgraded by adding motorisation for ultimate luxury and convenience. Whether your blockout blinds need to cover hard-to-reach windows or you want to eliminate the choking hazard posed by a roller blind chain, motorising your blockout roller blind is easy.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                If you are building a new home, reach out at the framing or roughing-in stage, and we will provide your builder with Molex cables that he will connect to your home's electricity. Battery-operated blockout roller blinds are also available for those who are happy to charge their blackout roller blinds every 4–6 months.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8">
                Installing S-fold or wave-fold sheer curtains in front of your blinds will take your blockout blinds to the next level, creating a seamless blend of privacy, light and modern elegance. The curtains will add visual appeal, offering soft, diffused light and a sophisticated, airy atmosphere.
              </p>
              <div className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-sm p-6 mb-8">
                <h3 className="font-semibold text-primary-foreground mb-4 text-sm label-uppercase">Motorisation Options</h3>
                <ul className="space-y-2 mb-4">
                  {[
                    "Somfy or Acmeda motors available",
                    "Battery motors from $120",
                    "Hardwired motors from $250",
                    "We organise the electrician for hardwired installs",
                    "Remote control or smart device operation",
                    "Compatible with Alexa, Google Home & Apple HomeKit",
                    "Retrofit motorisation for existing blinds",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-primary-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button asChild variant="brass" size="lg">
                <Link to="/contact">
                  Learn About Motorisation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div>
              <VideoSection videoId="rVfy5gXgwIA" title="Motorised Blockout Blinds Melbourne" />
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

      {/* ── BLOCK 6: SUPPLYING DIRECT FROM FACTORY ── */}
      <AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
              <MapPin className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Ensure a Perfect Fit</h3>
            <p className="text-body text-sm">
              Our team of experts will measure and install your window coverings to ensure the perfect fit every time. Whether you want to fit inside your window reveal or mount in a plaster pelmet, our technicians provide expert advice and an exact measure and fit, sealed by our Impeccable Fit Guarantee.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
              <Zap className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Effortless Motorisation</h3>
            <p className="text-body text-sm">
              Tiptop offers the latest Somfy or Alpha motors for the ultimate in affordable home automation. Light sensors and timers enable full control. Control your window furnishings through Alexa or Google Home from your smartphone or our range of easy-to-use remotes.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
              <Award className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Extensive Fabrics & Finishes</h3>
            <p className="text-body text-sm">
              You will be spoilt for choice with our large and luxurious selection of fabrics, tones, textures, hardware and finishes. Choose from our wide selection of blockout, light filtering, sheer or sunscreen fabrics. Our extensive range is sourced from local and international suppliers.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection imageUrl={showroomRollerBlinds} overlayText={true}>
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Consult the Experts</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Visit Our Clayton Showroom
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-4">
            Visit our Inspiration Showroom for an immersive design experience, where you can explore the latest trends, customisable options and allow our expert consultants to bring your vision to life.
          </p>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Get a complimentary in-home consultation from our leading designers and receive a free measure & quote with expert product advice. Discover the best blockout blind solutions for your project.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="brass" size="lg" onClick={openCalendly}>
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
            </Button>
            <Button asChild variant="premiumOutline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">
                Book a Home Design Consult
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 7: SHEER CURTAINS COMBO ── */}
      <DualImageSection
        image1={duoComboSheers}
        image2={lightFilteringRollerBlinds}
        imagePosition="right"
        caption="Blockout Blinds & Sheer Curtains • Berwick"
      >
        <span className="label-uppercase block mb-4">The Perfect Combination</span>
        <h2 className="heading-section text-foreground mb-6">
          Blockout Blinds with <em className="italic">S-Fold Sheer Curtains</em>
        </h2>
        <p className="text-body mb-6">
          Installing S-fold or wave-fold sheer curtains in front of your blockout blinds creates a seamless blend of privacy, light and modern elegance. The curtains add visual appeal, offering soft, diffused light and a sophisticated, airy atmosphere, while the blockout blind covers the window at night for total privacy.
        </p>
        <p className="text-body mb-6">
          Installed wall-to-wall and floor-to-ceiling, sheer curtains create a sense of height and space, while blockout roller blinds fit neatly in the reveal or on the architrave for a clean, minimalist finish. Choose from hundreds of fabrics, including premium and designer ranges, with textures, colours, and patterns that complement your sheers.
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
                <AccordionTrigger className="text-left text-base">How to install blackout blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Use a pencil to mark the position you selected for the bracket holes. Use a drill to screw brackets to window reveal or architrave, ensuring brackets are tightly fastened. Install the pin end of the blockout roller blind into one bracket, ensuring the pin 'clicks' into position. Install the control side end of the roller blind into the opposite bracket. Make sure the chain is facing down, and gently test the operation of your blind. Our blackout roller blinds price includes complimentary installation by our team of professional fitters.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-left text-base">Where to buy blackout blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  For direct-from-the-manufacturer prices and outstanding quality, Tiptop Blinds blackout blinds are manufactured onsite in our Clayton facility using the best available components and fabrics. For a complimentary measure and quote and free installation, contact Tiptop Blinds for all your blackout blinds.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-left text-base">How to clean blackout blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  If your blackout blinds are made from PVC or vinyl fabrics, you can use a damp sponge and multi-purpose soap to remove dirt or grime gently. For blackout blinds made from smooth or textured fabrics, use a vacuum to remove dust and a dry magic eraser if your blind has a stain you are trying to remove.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-left text-base">Will blackout blinds reduce heat?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Blackout blinds are made from dense opaque fabrics coated with a light-blocking, insulating layer that creates a barrier between the window and the room. In summer, UV radiation passes easily through the glass, heating the room. When the UV rays are blocked by blackout blinds, the heat is trapped between the blind and the window, unable to enter the space.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger className="text-left text-base">What are the best blackout blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Blackout roller blinds, also known as blockout roller blinds, are affordable for providing privacy and blocking light when room darkening is required. When superior darkening is required, blockout roller blinds can be installed in a cassette with side channels that ensure no light can filter through between the blind and the window.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger className="text-left text-base">What are blackout blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Blackout blinds are roller blinds made from blockout fabric, a dense opaque fabric coated in a light-blocking layer. Due to their minimalist aesthetic, they are an affordable yet stylish window covering option. Typically installed in the reveal or on the architrave of the window, blackout blinds provide nighttime privacy and room darkening.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-7">
                <AccordionTrigger className="text-left text-base">Difference between blackout and blockout blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Blockout roller blinds is the traditional name for roller blinds made from dense opaque fabrics coated in a light-blocking layer. Blackout blinds and blockout blinds are interchangeable names. Still, some people refer to blackout blinds when they think of a blockout roller blind combined with a cassette and side channels system that stops the light from filtering between the window and the blockout roller blinds.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-8">
                <AccordionTrigger className="text-left text-base">How much do blockout blinds cost?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Blockout roller blind prices differ depending on the fabric they are made from. When manufactured using builder's range fabrics like PVC, blockout roller blinds are an affordable, economical option. When blackout roller blinds are made from textured fabrics containing cotton and linen, the price can rise accordingly. Manually operated blockout roller blinds are cheaper than motorised roller blinds.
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
                name: "How to install blackout blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Use a pencil to mark the position for bracket holes. Screw brackets to window reveal or architrave. Install the pin end into one bracket, then the control side into the opposite bracket. Our price includes complimentary installation by our team of professional fitters.",
                },
              },
              {
                "@type": "Question",
                name: "Will blackout blinds reduce heat?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Blackout blinds are made from dense opaque fabrics coated with a light-blocking, insulating layer that creates a barrier between the window and the room, trapping heat between the blind and the window.",
                },
              },
              {
                "@type": "Question",
                name: "Difference between blackout and blockout blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Blockout and blackout blinds are interchangeable names. Some refer to blackout blinds as blockout roller blinds combined with a cassette and side channels that stop light filtering through.",
                },
              },
              {
                "@type": "Question",
                name: "How much do blockout blinds cost?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Prices depend on fabric choice. Builder's range PVC fabrics are affordable, while textured fabrics with cotton and linen cost more. Motorised options are priced higher than manual chain-operated blinds.",
                },
              },
            ],
          }),
        }}
      />

      <RollerTypeProjects types={["blockout"]} typeLabel="blockout roller blind" pagePath="/products/blinds/blockout-blinds" />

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
      <CalendlyDialog />
    </Layout>
  );
};

export default BlockoutBlindsPage;
