import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Phone, Star, Home, Shield, Truck, ChevronLeft, ChevronRight, Download, HelpCircle } from "lucide-react";
import { useEffect, useRef, useCallback, useState, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import useEmblaCarousel from "embla-carousel-react";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import TestimonialCard from "@/components/TestimonialCard";
import { getSuburbTestimonials } from "@/data/testimonials";
import { getSuburbProductContent } from "@/data/suburbSeoContent";
import { getProductImages } from "@/data/productImageMap";
import { getAllSuburbs } from "@/data/serviceAreas";
import { productCategories } from "@/data/products";
import BrochureLeadCapture from "@/components/BrochureLeadCapture";
import ShowroomDistanceBlock from "@/components/ShowroomDistanceBlock";
import NearbySuburbsBlock from "@/components/NearbySuburbsBlock";
import SuburbBreadcrumb from "@/components/SuburbBreadcrumb";
import SuburbFAQ from "@/components/SuburbFAQ";

// Images — same as RollerBlindsPage
import blockoutRollerBlinds from "@/assets/roller-blinds/blockout-roller-blinds-new.jpg";
import sunscreenRollerBlinds from "@/assets/roller-blinds/sunscreen-roller-blinds-new.jpg";
import motorisedRollerBlinds from "@/assets/roller-blinds/motorised-roller-blinds.jpg";
import blockoutBerwick from "@/assets/roller-blinds/blockout-roller-blinds-berwick.jpg";
import perfectDuoMobile from "@/assets/roller-blinds/perfect-duo-mobile.jpg";
import lightFilteringRollerBlinds from "@/assets/roller-blinds/light-filtering-roller-blinds.jpg";
import showroomRollerBlinds from "@/assets/roller-blinds/showroom-roller-blinds.jpg";
import doubleRollerBlinds from "@/assets/roller-blinds/double-roller-blinds-new.jpg";
import duoComboSheers from "@/assets/roller-blinds/duo-combo-sheers.jpg";
import heroBannerFallback from "@/assets/roller-blinds/hero-banner-new.jpg";
import heroMobile from "@/assets/roller-blinds/hero-mobile.jpg";

// Animated section — identical to RollerBlindsPage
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {imagePosition === "left" && (
              <motion.div
                className={`relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4] ${afterImageContent ? 'hidden lg:block' : ''}`}
                style={{ y }}
              >
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Roller Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0">
              {children}
              {afterImageContent && (
                <motion.div
                  className="relative overflow-hidden rounded-none aspect-[4/3] my-8 -mx-6 lg:hidden"
                  style={{ y }}
                >
                  <motion.img src={mobileImageUrl || imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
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
                    <motion.img src={mobileImageUrl} alt="" className="w-full h-full object-cover lg:hidden" style={{ scale }} />
                    <motion.img src={imageUrl} alt="" className="w-full h-full object-cover hidden lg:block" style={{ scale }} />
                  </>
                ) : (
                  <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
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
      <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-foreground font-semibold hover:underline mt-2">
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
              <YouTubeEmbed videoId={video.videoId} title={video.title} />
            </div>
          ))}
        </div>
      </div>
      <button onClick={() => emblaApi?.scrollPrev()} className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-md flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-30" disabled={!canScrollPrev} aria-label="Previous videos">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={() => emblaApi?.scrollNext()} className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-md flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-30" disabled={!canScrollNext} aria-label="Next videos">
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

interface SuburbRollerBlindsTemplateProps {
  suburb: { name: string; slug: string; postcode: string; region: string };
}

const SuburbRollerBlindsTemplate = ({ suburb }: SuburbRollerBlindsTemplateProps) => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = useMemo(() => getSuburbTestimonials(), []);
  const seoContent = getSuburbProductContent(suburb.slug, "roller-blinds");
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Nearby suburbs for internal linking
  const allSuburbs = getAllSuburbs();
  const nearbySuburbs = allSuburbs.filter(s => s.region === suburb.region && s.slug !== suburb.slug).slice(0, 4);
  const otherRegionSuburbs = allSuburbs.filter(s => s.region !== suburb.region).slice(0, 4);

  // Related products from blinds category
  const blindsCategory = productCategories.find(c => c.slug === "blinds");
  const relatedProducts = blindsCategory
    ? blindsCategory.subProducts.filter(sp => sp.slug !== "roller-blinds").slice(0, 3)
    : [];

  // FAQ data — localized
  const faqItems = [
    {
      question: `What is the difference between blockout and sunscreen roller blinds?`,
      answer: `Blockout roller blinds use a coated fabric that completely blocks all light, providing full privacy and darkness — ideal for bedrooms and media rooms in ${suburb.name}. Sunscreen roller blinds use an open-weave mesh fabric that reduces glare and heat while maintaining outward visibility during the day. For maximum flexibility, many ${suburb.name} customers pair both as double roller blinds.`,
    },
    {
      question: `How much do roller blinds cost in ${suburb.name}?`,
      answer: `Roller blind prices vary based on window size, fabric choice, and features like motorisation. Our factory-direct blockout roller blinds start at competitive prices, with premium and designer fabrics available. Battery-operated motors start from $120 per blind and hardwired from $250. Contact us on (03) 9544 4999 for a free, no-obligation quote tailored to your ${suburb.name} home.`,
    },
    {
      question: `Do you install roller blinds in ${suburb.name}?`,
      answer: `Yes, Tiptop Blinds provides professional roller blind installation throughout ${suburb.name} and the wider ${suburb.region} area. Our Clayton showroom is ${seoContent?.distanceFromShowroom || 'nearby'}, and we offer free in-home measure and quote services for all ${suburb.name} residents.`,
    },
    {
      question: `Can I get motorised roller blinds in ${suburb.name}?`,
      answer: `Absolutely! All types of roller blinds can be fitted with hardwired or battery-operated motors. Battery motors start from $120 and are rechargeable via USB. Hardwired motors start from $250 — we organise the electrician. A smart hub can also connect your blinds to Google Home, Amazon Alexa, and Apple HomeKit.`,
    },
    {
      question: `Can I get roller blinds for very wide windows?`,
      answer: `Yes — our roller blinds are available up to 3 metres wide in a single blind. For windows wider than 3 metres, we install multiple blinds side by side, joined with a centre bracket for a seamless appearance. All blinds are custom-measured and made to fit your exact window dimensions.`,
    },
    {
      question: `What is a double roller blind?`,
      answer: `A double roller blind combines two roller blinds on the same bracket — typically a blockout blind and a sunscreen blind on the same window. During the day, you use the sunscreen blind to filter light and maintain views. At night, the blockout blind provides full privacy and darkness. It's Melbourne's most popular window furnishing combination and perfect for ${suburb.name} homes.`,
    },
    {
      question: `Do you manufacture roller blinds in Melbourne?`,
      answer: `Yes — all our roller blinds are manufactured in our Clayton factory, which has been producing high-quality window furnishings for over 70 years. Manufacturing locally means faster turnaround times, better quality control, and the ability to produce custom sizes. We also offer factory tours from our Clayton showroom.`,
    },
  ];

  // JSON-LD
  useEffect(() => {
    const siteUrl = "https://tiptopblinds.com.au";
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LocalBusiness",
          "@id": `${siteUrl}/#business`,
          "name": "Tip Top Blinds — Blinds Shop Servicing " + suburb.name,
          "description": `Blinds shop and showroom servicing ${suburb.name}, ${suburb.region}. Factory-direct blockout, sunscreen, double & motorised roller blinds supplied and installed from our Clayton store. Visit our blinds showroom or book a free in-home measure.`,
          "url": `${siteUrl}/service-areas/${suburb.slug}/roller-blinds`,
          "telephone": "(03) 9544 4999",
          "address": { "@type": "PostalAddress", "streetAddress": "46-50 Buckland Street", "addressLocality": "Clayton", "addressRegion": "VIC", "postalCode": "3168", "addressCountry": "AU" },
          "geo": { "@type": "GeoCoordinates", "latitude": -37.9254, "longitude": 145.1209 },
          "areaServed": { "@type": "City", "name": suburb.name, "postalCode": suburb.postcode },
          "priceRange": "$$",
        },
        {
          "@type": "Service",
          "name": `Roller Blinds in ${suburb.name}`,
          "description": `Professional roller blind supply and installation in ${suburb.name}, VIC ${suburb.postcode}. Blockout, sunscreen, motorised & double roller blinds. Free measure and quote.`,
          "provider": { "@id": `${siteUrl}/#business` },
          "areaServed": { "@type": "City", "name": suburb.name, "postalCode": suburb.postcode, "addressRegion": "VIC" },
          "serviceType": "Roller Blinds",
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteUrl}/` },
            { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": `${siteUrl}/service-areas` },
            { "@type": "ListItem", "position": 3, "name": suburb.name, "item": `${siteUrl}/service-areas/${suburb.slug}` },
            { "@type": "ListItem", "position": 4, "name": "Roller Blinds", "item": `${siteUrl}/service-areas/${suburb.slug}/roller-blinds` },
          ],
        },
        {
          "@type": "FAQPage",
          "mainEntity": faqItems.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
          })),
        },
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'suburb-product-jsonld';
    script.textContent = JSON.stringify(jsonLd);
    const existing = document.getElementById('suburb-product-jsonld');
    if (existing) existing.remove();
    document.head.appendChild(script);

    document.title = `Roller Blinds Shop ${suburb.name} ${suburb.postcode} | Blinds Store Near You | Tiptop Blinds`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', `Looking for a blinds shop near ${suburb.name}? Tiptop Blinds — Melbourne's local roller blinds store with blockout, sunscreen & motorised options. Free measure. Call (03) 9544 4999.`);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${siteUrl}/service-areas/${suburb.slug}/roller-blinds`);

    return () => {
      const s = document.getElementById('suburb-product-jsonld');
      if (s) s.remove();
    };
  }, [suburb, faqItems]);

  return (
    <Layout>
      <title>{`Roller Blinds Shop ${suburb.name} ${suburb.postcode} | Blinds Store Near You | Tiptop Blinds`}</title>

      {/* ── HERO — identical to main roller blinds page ── */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          <img src={heroBannerFallback} alt={`Premium roller blinds in a ${suburb.name} home with window seat`} className="hidden md:block w-full h-full object-cover object-center" />
          <img src={heroMobile} alt={`Sunscreen roller blind installation in ${suburb.name}`} className="block md:hidden w-full h-full object-contain object-center" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.div
            className="flex items-center justify-center gap-2 text-white/80 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <MapPin className="w-4 h-4" />
            <span className="text-sm tracking-[0.25em] uppercase">{suburb.name} · {suburb.postcode}</span>
          </motion.div>
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase"
            initial={{ opacity: 0, letterSpacing: "0.35em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Roller Blinds
          </motion.h1>
          <motion.p
            className="text-white/70 text-lg md:text-xl mt-4 tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            in {suburb.name}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
            className="mt-8"
          >
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BREADCRUMB ── */}
      <SuburbBreadcrumb suburbName={suburb.name} suburbSlug={suburb.slug} productName="Roller Blinds" />

      {/* ── TRUST BADGES ── */}
      <section className="bg-primary py-4">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {[
              { icon: Shield, text: "5-Year Warranty" },
              { icon: Truck, text: "Free Installation" },
              { icon: Home, text: `Servicing ${suburb.name}` },
              { icon: Star, text: "500+ 5-Star Reviews" },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 text-primary-foreground/90">
                <badge.icon className="w-4 h-4 md:w-5 md:h-5 text-accent" />
                <span className="text-xs md:text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO CAROUSEL ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">Roller Blind Installations in {suburb.name}</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* ── BLOCK 1: BLOCKOUT ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl="/images/blockout-ercildoune.jpg"
        imagePosition="right"
        caption={`Blockout Roller Blinds • ${suburb.name} Project`}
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
          Blockout Roller Blinds {suburb.name} – Premium Quality at <em className="italic">Factory-Direct Prices</em>
        </h2>
        <p className="text-body mb-6">
          {suburb.name} homeowners choose Tiptop Blinds for factory-direct blockout roller blinds that deliver superior quality at prices that beat DIY-style blind shops. Manufactured in our Clayton factory, where we've crafted beautiful window furnishings for over 70 years, we offer everything from builder-range fabrics to premium and designer ranges, giving you choices to suit any style or budget.
        </p>
        <p className="text-body mb-6">
          We manage the entire process for you — we measure, manufacture, and install — so your blinds fit perfectly and function flawlessly without any stress. For added versatility, a sunscreen roller blind can be paired with your blockout blind to create stylish dual roller blinds for daytime privacy and light control.
        </p>
        <p className="text-body mb-6">
          Whether you prefer chain-operated or fully motorised blinds, hardwired or battery-operated, Tiptop Blinds ensures your {suburb.name} roller blinds are practical, elegant, and tailored to your home, combining professional results, convenience, and exceptional value in every installation.
        </p>
      </AnimatedSection>

      {/* ── BLOCK 2: SUNSCREEN ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl="/images/sunscreen-wellington.jpg"
        imagePosition="left"
        className="bg-secondary"
        caption={`Sunscreen Roller Blinds • ${suburb.name} Project`}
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
          Sunscreen Roller Blinds {suburb.name} – <em className="italic">Factory Priced for {suburb.name} Homes</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop Blinds offers {suburb.name} homeowners a wide range of sunscreen, E-screen, screen, and sheer roller blinds, perfect for controlling light, reducing glare, and maintaining outward visibility in living areas, kitchens, and offices. Manufactured in our Clayton factory, our collection includes hundreds of fabrics, from our most popular Gracetech Classic Cool to premium and designer options, in a variety of colours, textures, and openness levels.
        </p>
        <p className="text-body mb-8">
          Sunscreen blinds can also be paired with blockout roller blinds to create dual roller blinds, providing flexible day-and-night control. Available chain-operated or fully motorised, hardwired or battery-operated, they offer effortless operation while complementing any {suburb.name} interior style. Visit our Clayton showroom to explore the full fabric library and see our signature wrapped bottom rail, giving every sunscreen or sheer roller blind a polished, luxurious finish.
        </p>
      </AnimatedSection>

      {/* ── BLOCK 3: MOTORISED ROLLER BLINDS ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Smart Home Ready</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Motorised Roller Blinds {suburb.name} – <em className="italic">Effortless Luxury and Energy Efficiency</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Experience the ease and luxury of motorised roller blinds in your {suburb.name} home, where a single press of a button raises or lowers your blinds seamlessly. Designed for convenience and modern living, they transform daily routines, allowing you to control light and privacy with absolute simplicity.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Motorised blinds also offer significant energy efficiency benefits for {suburb.name} homes. They can be programmed to adjust throughout the day, reducing heat in summer and retaining warmth in winter, helping lower energy consumption and bills.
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
                <a href="https://alfrescoblindsco.com.au/wp-content/uploads/2020/04/Download-Rollease-Acmeda-Automate.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-primary-foreground font-semibold hover:underline mt-2">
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
              <img src="/images/motorised-mounteliza.jpg" alt={`Motorised Roller Blinds ${suburb.name} – Mount Eliza Project`} className="w-full rounded-sm object-contain" loading="lazy" />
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
        caption={`Double roller blinds • ${suburb.name} Installation`}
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
          Double Roller Blinds {suburb.name} – <em className="italic">Dual Functionality for Day & Night</em>
        </h2>
        <p className="text-body mb-6">
          Our blockout roller blinds are often paired with sunscreen blinds to create double roller blinds for {suburb.name} homes, offering the perfect combination of daytime light filtering and privacy, plus nighttime blockout. The unique bracket system allows both blinds to be installed on the same bracket for seamless operation.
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
            <YouTubeEmbed videoId="ZYUJxLZXvsY" title="Roller Blinds Inspiration" />
            <YouTubeEmbed videoId="UPbTRp3fVPQ" title="Roller Blinds Project Showcase" />
            <YouTubeEmbed videoId="d6d9kAAlXU4" title="Roller Blinds Before & After" />
          </div>
        </div>
      </section>

      {/* ── BLOCK 5: DESIGNER BLOCKOUT FABRICS ── */}
      <AnimatedSection
        imageUrl="/images/blockout-regentstreet.jpg"
        imagePosition="left"
        caption={`Blockout Roller Blinds • ${suburb.name} Interior Design`}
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
          Blockout Roller Blinds That Complement Your {suburb.name} <em className="italic">Interior Design</em>
        </h2>
        <p className="text-body mb-6">
          Choosing the right blockout roller blind fabric and colour is essential for creating a cohesive, elevated interior in your {suburb.name} home. At Tiptop Blinds, our selection ranges from builder-range fabrics to premium and designer blockout fabrics, giving you endless options to blend with or contrast your walls, joinery, flooring, and furniture.
        </p>
        <p className="text-body mb-6">
          Textured whites and off-whites remain popular for blending seamlessly with common paint shades, while coordinating blinds alongside tiles or joinery in kitchens, bathrooms, and living areas ensures a polished, sophisticated finish. In bedrooms, patterned designer blockout fabrics can complement carpets and soft furnishings, adding personality without compromising functionality.
        </p>
        <p className="text-body mb-6">
          Textures also play a key role: smooth fabrics suit a minimalist, modern aesthetic, while woven or tactile fabrics introduce warmth and depth, allowing your blockout roller blinds to enhance the style and atmosphere of any room in your {suburb.name} home.
        </p>
      </AnimatedSection>

      {/* ── BLOCK 6: DESIGNER SUNSCREEN ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl={sunscreenRollerBlinds}
        imagePosition="right"
        className="bg-secondary"
        caption={`Sunscreen roller blind • ${suburb.name} Installation`}
      >
        <span className="label-uppercase block mb-4">Premium Style</span>
        <h2 className="heading-section text-foreground mb-6">
          Designer Sunscreen Roller Blinds – <em className="italic">Daytime Privacy with Style</em>
        </h2>
        <p className="text-body mb-6">
          Choosing a premium or designer fabric for your sunscreen or sheer roller blind elevates the look and feel of any {suburb.name} interior. Any fabric that is see-through, allowing clear outward views while providing daytime privacy, is considered a sunscreen or sheer roller blind fabric. These blinds diffuse light, reduce glare, and repel some heat, making them perfect for living areas, kitchens, or offices.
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
        imageUrl="/images/lightfiltering-arborstr.jpg"
        imagePosition="left"
        caption={`Light-Filtering Roller Blinds • ${suburb.name}`}
      >
        <span className="label-uppercase block mb-4">The Middle Ground</span>
        <h2 className="heading-section text-foreground mb-6">
          Light-Filtering Roller Blinds {suburb.name} – <em className="italic">Translucent Style and Privacy</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop Blinds offers {suburb.name} homeowners a wide selection of light-filtering roller blinds, also known as translucent roller blinds, providing the perfect balance between blockout blinds and sunscreen or sheer blinds. These fabrics allow natural light to fill a room without darkening it, while maintaining daytime privacy.
        </p>
        <p className="text-body mb-6">
          Unlike sunscreen blinds, translucent fabrics obscure views completely — you can tell whether it's light or dark outside, but shapes and details remain hidden, similar to frosted glass. Light-filtering roller blinds offer some privacy at night, with only faint shadows visible from outside when interior lights are on.
        </p>
        <p className="text-body mb-8">
          Ideal for bathrooms, west-facing windows, or spaces where strong sunlight needs to be controlled without creating full darkness, they are also perfect for offices and commercial environments where moderate privacy is desired. At Tiptop Blinds, our hundreds of fabrics, textures, colours, and designs allow you to customise your translucent roller blinds to perfectly suit your {suburb.name} interiors.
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
          <p className="text-lg text-primary-foreground/80 mb-6">
            Our Clayton showroom is {seoContent?.distanceFromShowroom || 'conveniently close to'} {suburb.name}. The roller blind display showcases the latest collection of blockout, sunscreen, and light-filtering fabrics, all finished with our flagship fabric-wrapped base rail. Visitors can explore thousands of fabrics, experiencing textures, colours, and transparency levels firsthand.
          </p>
          {seoContent && (
            <p className="text-lg text-primary-foreground/80 mb-8">
              {seoContent.uniqueSellingPoint}
            </p>
          )}
          <div className="flex flex-wrap gap-4">
            <Button variant="brass" size="lg" onClick={openCalendly}>
              <MapPin className="w-5 h-5 mr-2" />
              Book Showroom Visit
            </Button>
            <BrochureLeadCapture suburb={suburb.name} sourcePage={`suburb-roller-blinds-${suburb.slug}`} />
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 8: THE PERFECT DUO ── */}
      <AnimatedSection
        imageUrl={blockoutBerwick}
        mobileImageUrl={perfectDuoMobile}
        imagePosition="right"
        caption={`Blockout roller blind with s-fold sheer curtains • ${suburb.name}`}
      >
        <span className="label-uppercase block mb-4">{suburb.name}'s Best-Selling Combo</span>
        <h2 className="heading-section text-foreground mb-6">
          The Perfect Duo – Blockout Roller Blinds and <em className="italic">S-Fold Sheer Curtains</em>
        </h2>
        <p className="text-body mb-6">
          Elevate your {suburb.name} home with our best-selling combination of blockout roller blinds and S-fold sheer curtains, balancing practicality and luxury. The layered design softens interiors, filters natural light, and adds elegance, while blockout roller blinds provide complete privacy and light control for restful nights.
        </p>
        <p className="text-body mb-6">
          Installed wall-to-wall and floor-to-ceiling, sheer curtains create a sense of height and space, while roller blinds fit neatly in the reveal or on the architrave for a clean, minimalist finish. Choose from hundreds of fabrics, including premium and designer ranges, with textures, colours, and patterns that complement your sheers or coordinate with walls.
        </p>
        <p className="text-body mb-8">
          Motorisation adds effortless convenience, with hardwired or battery-operated systems controllable via smart devices. This combination also enhances insulation, keeping {suburb.name} rooms comfortable through Melbourne's summers and winters.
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
            <h2 className="heading-section text-foreground mb-4">Trusted by {suburb.name} Homeowners</h2>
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

      {/* ── SHOWROOM DISTANCE (LOCAL SEO) ── */}
      <SuburbFAQ suburbName={suburb.name} suburbSlug={suburb.slug} region={suburb.region} productName="Roller Blinds" distanceFromShowroom={seoContent?.distanceFromShowroom} />

      <ShowroomDistanceBlock suburb={suburb} shopLabel="Roller Blinds Shop" productKeyword="roller blinds" />

      {/* ── NEARBY SUBURBS (INTERNAL LINKING SEO) ── */}
      <NearbySuburbsBlock suburb={suburb} productSlug="roller-blinds" productLabel="Roller Blinds" />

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
              Roller Blinds {suburb.name} — <em className="font-serif">FAQ</em>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-base">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* ── RELATED PRODUCTS ── */}
      {relatedProducts.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="label-uppercase block mb-4">More Options</span>
              <h2 className="heading-section text-foreground mb-4">Other Blinds in {suburb.name}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((related) => {
                const relatedImages = getProductImages(related.slug);
                return (
                  <Link key={related.slug} to={`/service-areas/${suburb.slug}/${related.slug}`} className="group bg-background rounded-sm overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={relatedImages.section1} alt={`${related.name} in ${suburb.name}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-lg font-medium text-foreground mb-2 group-hover:text-accent transition-colors">{related.name} in {suburb.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{related.description}</p>
                      <span className="text-accent text-sm flex items-center">Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── NEARBY SUBURBS ── */}
      {(nearbySuburbs.length > 0 || otherRegionSuburbs.length > 0) && (
        <section className="section-padding">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="label-uppercase block mb-4">Nearby Areas</span>
              <h2 className="heading-section text-foreground mb-4">Roller Blinds Also Available In</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {[...nearbySuburbs, ...otherRegionSuburbs].map((nearbySuburb) => (
                <Link key={nearbySuburb.slug} to={`/service-areas/${nearbySuburb.slug}/roller-blinds`} className="bg-secondary px-6 py-3 rounded-sm hover:bg-accent hover:text-accent-foreground transition-colors text-sm">
                  Roller Blinds in {nearbySuburb.name}
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="premiumOutline" size="sm">
                <Link to="/service-areas">View All Service Areas <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </div>
          </div>
        </section>
      )}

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
              Book Your Free Roller Blinds Consultation in {suburb.name}
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Our experts will visit your {suburb.name} home, measure every window, and guide you through hundreds of fabric options — at no cost.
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

export default SuburbRollerBlindsTemplate;
