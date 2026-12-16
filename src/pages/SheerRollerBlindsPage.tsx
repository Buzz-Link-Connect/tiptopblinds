import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Star, Truck, ChevronLeft, ChevronRight, Download } from "lucide-react";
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
import { MotorisedBlindsOfferPopup } from "@/components/LazyPopups";
import RollerTypeProjects from "@/components/roller/RollerTypeProjects";

// Sheer curtain images
import heroBanner from "@/assets/sheer-curtains/hero-banner.jpg";
import sfoldMelbourne from "@/assets/sheer-curtains/sfold-melbourne.jpg";
import linenAlbertPark from "@/assets/sheer-curtains/linen-albert-park.jpg";
import linenBlend1 from "@/assets/sheer-curtains/linen-blend-1.jpg";
import linenBlend2 from "@/assets/sheer-curtains/linen-blend-2.jpg";
import doubleCurtains1 from "@/assets/sheer-curtains/double-curtains-1.jpg";
import blockoutRoller2 from "@/assets/sheer-curtains/blockout-roller-2.jpg";
import commercialSheers from "@/assets/sheer-curtains/commercial-sheers.jpg";
import bathroomSheers2 from "@/assets/sheer-curtains/bathroom-sheers-2.jpg";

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
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Sheer roller blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Sheer Roller Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Sheer roller blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Sheer Roller Blinds • Melbourne Project"}</p>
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
        <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Sheer roller blinds")} className="w-full h-full object-cover" />
      </motion.div>
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-12" style={{ y: y2 }}>
        <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Sheer roller blinds")} className="w-full h-full object-cover" />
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

const sheerVideos = [
  { videoId: "uyq1jJS0vvU", title: "Sheer Roller Blinds Melbourne – Tiptop Blinds" },
  { videoId: "ioBiDX8-PDw", title: "Sunscreen Roller Blinds Installation" },
  { videoId: "fQRKdxWM33Q", title: "E-Screen Roller Blinds Showcase" },
  { videoId: "rVfy5gXgwIA", title: "Smart Sheer Roller Blinds" },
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
          {sheerVideos.map((video) => (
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

const sheerRollerBlindsJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Blinds", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Sheer Roller Blinds", "item": "https://tiptopblinds.com.au/products/blinds/sheer-roller-blinds" }] }, { "@type": "Product", "name": "Sheer Roller Blinds Melbourne", "description": "Light filtering sheer roller blinds for soft diffused light. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tiptop Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "200", "highPrice": "800" } }] };

const SheerRollerBlindsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Sheer sunscreen roller blinds in Melbourne. UV protection while maintaining views. Custom made & installed. Free measure & quote. Call (03) 9544 4999.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Sheer Roller Blinds Melbourne | Sunscreen | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Sheer sunscreen roller blinds in Melbourne. UV protection while maintaining views. Custom made & installed. Free measure & quote. Call (03) 9544 4999.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/blinds/sheer-roller-blinds");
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
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sheerRollerBlindsJsonLd) }} />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={heroBanner} alt="Sheer sunscreen roller blinds in a modern Melbourne home" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Sheer Blinds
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
            <h2 className="heading-subsection text-foreground">Sheer Roller Blind Installations</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* ── BLOCK 1: SUNSCREEN ROLLER BLINDS — DAYTIME PRIVACY ── */}
      <AnimatedSection
        imageUrl={sfoldMelbourne}
        imagePosition="right"
        caption="Sunscreen Roller Blinds • Daytime Privacy & Glare Reduction"
      >
        <span className="label-uppercase block mb-4">Daytime Privacy & Glare Reduction</span>
        <h2 className="heading-section text-foreground mb-6">
          Sunscreen Roller Blinds – <em className="italic">for Daytime Privacy and Glare Reduction</em>
        </h2>
        <p className="text-body mb-6">
          Our sheer <Link to="/products/blinds/roller-blinds" className="underline">roller blinds Melbourne</Link>, often referred to as sunscreen roller blinds or e-screens, are a modern window treatment that offers daytime privacy, reduces heat and glare, all while providing an unobstructed view of the outdoors. They come in a vast array of fabrics, colours, and hardware options, making them favoured in contemporary homes due to their sleek design and appealing aesthetic.
        </p>
        <p className="text-body mb-6">
          These blinds are commonly used in living areas, kitchens, and other windows where complete darkness at night is not required, as well as in commercial environments and offices.
        </p>
        <p className="text-body mb-6">
          Often paired with a blockout roller blind to form dual roller blinds, also referred to as double roller blinds, sheer roller blinds offer the necessary daytime privacy in bedrooms, bathrooms, and living areas that face neighbouring properties. The trend of motorising sunscreen blinds is increasingly gaining traction, with battery-operated options now available, allowing you to automate your sheer roller blind without needing an electrician's assistance.
        </p>
        <p className="text-body mb-6">
          Tiptop's most popular sunscreen roller blinds are crafted from fabrics featuring a 5% openness in their weave, enabling clear views without sacrificing privacy and UV protection. For those seeking enhanced visibility through the roller blinds, sheer roller blinds with 10% openness are also offered, providing a more transparent look. All of our sheer blinds are manufactured on site in our Clayton factory using Australian made and imported fabrics sourced from around the world.
        </p>
        <SpecBox
          title="Factory-Direct Sunscreen Roller Blinds"
          items={[
            "5% and 10% openness fabrics available",
            "Vast selection of colours and textures",
            "Oval base rail: white, black or anodised",
            "Chain control: white, black or silver",
            "Upgrade to double roller with blockout blind",
            "Up to 3m wide",
            "Motorisation available — battery or hardwired",
          ]}
        />
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: SUPERIOR CUSTOM MADE SHEER BLINDS ── */}
      <AnimatedSection
        imageUrl={linenAlbertPark}
        imagePosition="left"
        className="bg-secondary"
        caption="Custom Made Sheer Blinds • Clayton Factory"
      >
        <span className="label-uppercase block mb-4">Factory-Direct Quality</span>
        <h2 className="heading-section text-foreground mb-6">
          Superior, Custom Made <em className="italic">Sheer Blinds</em>
        </h2>
        <p className="text-body mb-6">
          Established in 1956, Tiptop Blinds is a family-owned business specialising in manufacturing high-quality blinds and outdoor shade solutions. Our dedicated facility on Buckland Street in Clayton is where we craft Australian-made blinds, curtains, and awnings, offering them at direct-from-the-manufacturer prices.
        </p>
        <p className="text-body mb-6">
          Our experienced team of consultants provides complimentary in-home consultations, where they discuss your project, offer expert advice, measure your windows, and provide a quote. In 2002, we opened our state-of-the-art showroom, situated in front of our factory, to give clients the opportunity to see, touch, and feel our extensive range of products and fabrics.
        </p>
        <p className="text-body mb-6">
          From sheer curtains to Roman blinds, blockout and sunscreen roller blinds, and plantation shutters, our full selection of window treatments is available for viewing at the Tiptop showroom. You can also book a complimentary 45-minute showroom consultation with our in-house interior designer.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/showroom">
            Visit Our Showroom
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 3: ENVIRONMENTALLY FRIENDLY ── */}
      <AnimatedSection
        imageUrl={linenBlend1}
        imagePosition="right"
        caption="Environmentally Friendly Sunscreen Roller Blinds"
      >
        <span className="label-uppercase block mb-4">Energy Efficient</span>
        <h2 className="heading-section text-foreground mb-6">
          Environmentally Friendly <em className="italic">Sunscreen Roller Blinds</em>
        </h2>
        <p className="text-body mb-6">
          Sunscreen roller blinds offer protection from UV rays, reducing their impact by 90% to 99%. Acting as a barrier, they filter or reflect sunlight, which can lead to a significant drop in energy costs by keeping your home cooler during the summer months. Our sheer roller blinds are crafted from high-quality fabrics that retain heat in the winter, minimising heat loss through windows and lowering heating expenses.
        </p>
        <p className="text-body mb-6">
          Sheer roller blinds, also known as e-screen blinds, help to block UV rays, safeguarding timber floors, carpets, furniture, and artwork from fading.
        </p>
        <p className="text-body mb-6">
          At Tiptop, we suggest installing sunscreen roller blinds on every window facing north or west in Melbourne, as the strong afternoon sun can cause deterioration over time. Many homeowners prefer sunscreen blinds in white tones that harmonise with their wall colours, whereas commercial establishments frequently select black mesh sheer fabric for their e-screens, as the black contrasts sharply with the bright outdoor setting, aiding the eyes in focusing beyond the mesh.
        </p>
        <SpecBox
          title="UV & Energy Benefits"
          items={[
            "Blocks 90–99% of harmful UV rays",
            "Reduces heat gain in summer months",
            "Retains warmth during winter",
            "Protects floors, furniture & artwork from fading",
            "Available in white, neutral and black mesh tones",
          ]}
        />
        <Button asChild variant="premium">
          <Link to="/contact">
            Get a Free Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 4: LINKED SHEER ROLLER BLINDS ── */}
      <DualImageSection
        image1={doubleCurtains1}
        image2={blockoutRoller2}
        imagePosition="right"
        caption="Linked Sheer Roller Blinds • Large Windows"
      >
        <span className="label-uppercase block mb-4">Large Windows & Doors</span>
        <h2 className="heading-section text-foreground mb-6">
          Linked Sheer Roller Blinds for <em className="italic">Large Windows and Doors</em>
        </h2>
        <p className="text-body mb-6">
          Sunscreen roller blinds can be manufactured up to 3 metres wide. For large windows or doors requiring sunscreen blinds, a linking system is used to connect the blinds, allowing them to be controlled with a single chain or motor if desired.
        </p>
        <p className="text-body mb-6">
          When installing e-screen roller blinds in hard-to-reach areas, such as voids, behind bathtubs, or furniture, we recommend motorising the blinds. This enables you to raise or lower them conveniently using a remote control. For the ultimate in luxury and convenience, we can integrate your blinds with your home automation system and smart devices.
        </p>
        <p className="text-body mb-8">
          Battery-operated blinds used daily typically require charging every 4–6 months. We provide a USB charger for easy recharging of the blind motors.
        </p>
        <SpecBox
          title="Linked & Motorised Options"
          items={[
            "Link multiple blinds for unified control",
            "Motorise for hard-to-reach areas",
            "Battery recharge every 4–6 months",
            "Smart home integration available",
            "USB charger included with battery motors",
          ]}
        />
        <Button asChild variant="premiumOutline">
          <Link to="/contact">
            Explore Motorised Options
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 5: ADD BLOCKOUT OR SHEER CURTAIN ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Elevate Your Style</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Add a Blockout Roller, <em className="italic">Sheer Curtain or Bonded Pelmet</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                For the latest interior design trends, combine sunscreen and sheer roller blinds with a blackout roller blind or sheer curtain to elevate both style and functionality. Transform your space by turning your sunscreen roller blind into a dual roller blind, which seamlessly integrates light control and privacy.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Dual roller blinds can be installed on separate brackets, with the sunscreen blind positioned in the window reveal and the blackout roller blind mounted on the architrave for enhanced room darkening, or on a double bracket that holds both blinds.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8">
                Pairing your sunscreen roller blinds with sheer curtains in wave, S-fold, or pencil pleat patterns will add sophistication and elegance while diffusing light and creating a soft, opulent atmosphere in any space. Pelmets can be added to conceal the mechanism and add a chic, designer finish — available in the same fabric as the sheer roller blind or a contrasting material bonded to the pelmet.
              </p>
              <div className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-sm p-6 mb-8">
                <h3 className="font-semibold text-primary-foreground mb-4 text-sm label-uppercase">Pairing Options</h3>
                <ul className="space-y-2">
                  {[
                    "Pair with blockout roller blind for dual rollers",
                    "Add S-fold or pencil pleat sheer curtains",
                    "Bonded pelmets for a seamless finish",
                    "Twin bracket or separate bracket mounting",
                    "Motorise one or both blinds",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-primary-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button asChild variant="brass" size="lg">
                  <Link to="/contact">
                    Book a Free Consultation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="premiumOutline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/products/curtains/sheer-curtains">
                    View Sheer Curtains
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
            <div>
              <VideoSection videoId="uyq1jJS0vvU" title="Sheer Roller Blinds with Curtains" />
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

      {/* ── BLOCK 6: FACTORY DIRECT ── */}
      <AnimatedSection
        imageUrl={commercialSheers}
        imagePosition="left"
        caption="Factory-Direct Sheer Blinds • Melbourne"
      >
        <span className="label-uppercase block mb-4">Direct From Our Melbourne Factory</span>
        <h2 className="heading-section text-foreground mb-6">
          Supplying Direct from Our <em className="italic">Melbourne Factory</em>
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Ensure a Perfect Fit</h3>
            <p className="text-body mb-4">
              Our team of experts will measure and install your window coverings to ensure the perfect fit every time. Whether you want to fit inside your window reveal or mount in a plaster pelmet to conceal a header, our technicians provide expert advice and an exact measure and fit. Our dedication to customer satisfaction is sealed by our Impeccable Fit Guarantee.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Effortless Motorisation</h3>
            <p className="text-body mb-4">
              Tiptop offers the latest Somfy or Alpha motors for the ultimate in affordable home automation. Light sensors and timers enable full control of the opening and closing of your blinds to enhance your busy lifestyle. Control your window furnishings through Alexa or Google Home from your smartphone or our range of easy-to-use remotes.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Extensive Fabrics & Finishes</h3>
            <p className="text-body mb-4">
              You will be spoilt for choice with our large and luxurious selection of fabrics, tones, textures, hardware and finishes. Choose from our wide selection of blockout, light filtering, sheer or sunscreen fabrics sourced from local and international suppliers, allowing you to customise your project.
            </p>
          </div>
        </div>
        <Button asChild variant="premiumOutline">
          <Link to="/showroom">
            Explore Our Showroom
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection imageUrl={bathroomSheers2} overlayText={true}>
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Consult the Interior Design Experts
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-4">
            Visit our Inspiration Showroom for an immersive design experience, where you can explore the latest trends, customisable options and allow our expert consultants to bring your vision to life.
          </p>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Get a complimentary in-home consultation from our leading designers and receive a free measure & quote with expert product advice. Discover the best window solutions for your project.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="brass" size="lg" onClick={openCalendly}>
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
            </Button>
            <Button asChild variant="premiumOutline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">
                Book a Home Design Consult
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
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
                <AccordionTrigger className="text-left text-base">Do sunscreen blinds reduce heat?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes, sunscreen blinds reduce heat by blocking harmful UV rays. These ultra violet rays are a major source of heat gain in a room. Adding a sunscreen fabric in the form of a sheer roller blind in front of the glass window or door stops a significant amount of heat from entering the space. The mesh or sheer fabric of e-screen blinds allows airflow which also maintains a comfortable temperature in the room. Light coloured sunscreen blinds are better as darker colours absorb more heat, especially in Melbourne's north and west orientations.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-left text-base">How much do sheer blinds cost?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Sheer roller blinds are an inexpensive window covering product. Sunscreen blinds are essentially a piece of fabric that rolls on a tube that is installed in the reveal or on the architrave of a window. It has a weighted bottom bar and a chain. When a builder's range fabric is selected the sheer roller blind can start at $50.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-left text-base">How to clean sunscreen roller blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Sunscreen roller blinds are often made from a water resistant fabric that looks like mesh. It can be sprayed with an all-purpose cleaner and wiped down with a clean cloth. It is always advised to try a hidden spot before proceeding to clean the blind. Regularly vacuuming the blind is recommended in order to remove dust build up.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-left text-base">How to clean sheer roller blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Sheer roller blinds made from mesh type fabric are water resistant and can be cleaned with an all-purpose spray and damp cloth. They should be vacuumed regularly in order to prevent dust build up. Sheer roller blinds made from linen and cotton fabrics should be handled with care. We recommend using a magic eraser sponge that is slightly damp and gently wiping off any mark or stain from your blind. Cleaning wipes and baby wipes can also be used if first tested on a hidden area.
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
                name: "Do sunscreen blinds reduce heat?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, sunscreen blinds reduce heat by blocking harmful UV rays. Adding a sunscreen fabric in the form of a sheer roller blind in front of the glass window or door stops a significant amount of heat from entering the space.",
                },
              },
              {
                "@type": "Question",
                name: "How much do sheer blinds cost?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sheer roller blinds are an inexpensive window covering. When a builder's range fabric is selected the sheer roller blind can start at $50.",
                },
              },
              {
                "@type": "Question",
                name: "How to clean sunscreen roller blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sunscreen roller blinds can be sprayed with an all-purpose cleaner and wiped down with a clean cloth. Regularly vacuuming is recommended to remove dust build up.",
                },
              },
            ],
          }),
        }}
      />

      <RollerTypeProjects types={["sunscreen", "light-filtering"]} typeLabel="sunscreen and light-filtering roller blind" pagePath="/products/blinds/sheer-roller-blinds" />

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
              Our experts will visit your home, measure every window, and guide you through hundreds of sheer fabric options — at no cost.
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
      <MotorisedBlindsOfferPopup triggerDelay={3000} />
    </Layout>
  );
};

export default SheerRollerBlindsPage;
