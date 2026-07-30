import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Phone, Star, Home, Shield, Truck, ChevronLeft, ChevronRight, HelpCircle } from "lucide-react";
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
import { getAllSuburbs } from "@/data/serviceAreas";
import { getSuburbGeo, SHOWROOM_GEO } from "@/data/suburbCoordinates";
import { productCategories } from "@/data/products";
import BrochureLeadCapture from "@/components/BrochureLeadCapture";
import ShowroomDistanceBlock from "@/components/ShowroomDistanceBlock";
import NearbySuburbsBlock from "@/components/NearbySuburbsBlock";
import SuburbBreadcrumb from "@/components/SuburbBreadcrumb";
import SuburbFAQ from "@/components/SuburbFAQ";

// Images — same as SheerCurtainsPage
import heroBanner from "@/assets/sheer-curtains/hero-banner.jpg";
import sheerCurtainsWhite from "@/assets/sheer-curtains-white.png";
import showroomHero from "@/assets/showroom-hero.jpg";
import sfoldErcildoune from "@/assets/sheer-curtains/sfold-ercildoune.jpg";
import linenAlbertPark from "@/assets/sheer-curtains/linen-albert-park.jpg";
import linenBlend1 from "@/assets/sheer-curtains/linen-blend-1.jpg";
import linenBlend2 from "@/assets/sheer-curtains/linen-blend-2.jpg";
import linenLookMolesworth from "@/assets/sheer-curtains/linen-look-molesworth.jpg";
import doubleCurtains1 from "@/assets/sheer-curtains/double-curtains-1.jpg";
import blockoutRoller2 from "@/assets/sheer-curtains/blockout-roller-2.jpg";
import decorativeRods2 from "@/assets/sheer-curtains/decorative-rods-2.jpg";
import blockoutCurtains1 from "@/assets/sheer-curtains/blockout-curtains-1.jpg";
import blockoutCurtains2 from "@/assets/sheer-curtains/blockout-curtains-2.jpg";
import curvedTrack2 from "@/assets/sheer-curtains/curved-track-2.jpg";
import bayWindow1 from "@/assets/sheer-curtains/bay-window-1.jpg";
import bathroomSheers2 from "@/assets/sheer-curtains/bathroom-sheers-2.jpg";
import commercialSheers from "@/assets/sheer-curtains/commercial-sheers.jpg";
import voidCurtains1 from "@/assets/sheer-curtains/void-curtains-1.jpg";
import voidCurtains2 from "@/assets/sheer-curtains/void-curtains-2.jpg";

// Animated section — identical to SheerCurtainsPage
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
              imageBackground ? (
                <motion.div
                  className="bg-secondary rounded-md shadow-medium p-3 md:p-4 aspect-[4/3] lg:aspect-[3/4] lg:min-h-[500px]"
                  style={{ y }}
                >
                  <div className="relative overflow-hidden rounded-sm w-full h-full">
                    <motion.img
                      src={imageUrl}
                      alt=""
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
                    alt=""
                    className={`absolute inset-0 w-full h-full object-cover ${imageClassName}`}
                    style={{ scale }}
                  />
                  <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground">{caption || "Sheer Curtains • Melbourne Project"}</p>
                  </div>
                </motion.div>
              )
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              imageBackground ? (
                <motion.div
                  className="bg-secondary rounded-md shadow-medium p-3 md:p-4 aspect-[4/3] lg:aspect-[3/4] lg:min-h-[500px]"
                  style={{ y }}
                >
                  <div className="relative overflow-hidden rounded-sm w-full h-full">
                    <motion.img
                      src={imageUrl}
                      alt=""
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
                    alt=""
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
      <div className="container mx-auto px-6 lg:px-8">{children}</div>
    </motion.section>
  );
};

// Dual image section — identical to SheerCurtainsPage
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
              <img src={image1} alt="" className="w-full h-full object-cover" />
              {caption1 && (
                <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm hidden md:block">
                  <p className="text-xs text-muted-foreground">{caption1}</p>
                </div>
              )}
            </div>
          </motion.div>
          <motion.div className="bg-foreground/20 rounded-md shadow-md p-2 md:p-3 aspect-[3/4]" style={{ y: y2 }}>
            <div className="relative overflow-hidden rounded-sm w-full h-full">
              <img src={image2} alt="" className="w-full h-full object-cover" />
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
            <img src={image1} alt="" className="w-full h-full object-cover" />
            {caption1 && (
              <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-xs px-3 py-2 rounded-sm hidden md:block">
                <p className="text-xs text-muted-foreground">{caption1}</p>
              </div>
            )}
          </motion.div>
          <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y: y2 }}>
            <img src={image2} alt="" className="w-full h-full object-cover" />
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {imagePosition === "left" && renderImages()}
          <div>{children}</div>
          {imagePosition === "right" && renderImages()}
        </div>
      </div>
    </motion.section>
  );
};

const VideoSection = ({
  videoId, title, className = "",
}: { videoId: string; title: string; className?: string }) => (
  <YouTubeEmbed videoId={videoId} title={title} className={className} />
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

interface SuburbSheerCurtainsTemplateProps {
  suburb: { name: string; slug: string; postcode: string; region: string };
}

const SuburbSheerCurtainsTemplate = ({ suburb }: SuburbSheerCurtainsTemplateProps) => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = useMemo(() => getSuburbTestimonials(), []);
  const seoContent = getSuburbProductContent(suburb.slug, "sheer-curtains");
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Nearby suburbs
  const allSuburbs = getAllSuburbs();
  const nearbySuburbs = allSuburbs.filter(s => s.region === suburb.region && s.slug !== suburb.slug).slice(0, 4);
  const otherRegionSuburbs = allSuburbs.filter(s => s.region !== suburb.region).slice(0, 4);

  // Related products from curtains category
  const curtainsCategory = productCategories.find(c => c.slug === "curtains");
  const relatedProducts = curtainsCategory
    ? curtainsCategory.subProducts.filter(sp => sp.slug !== "sheer-curtains").slice(0, 3)
    : [];

  // FAQ data — localized for suburb
  const faqItems = [
    {
      question: `Do you install sheer curtains in ${suburb.name}?`,
      answer: `Yes, Tiptop Blinds provides professional sheer curtain installation throughout ${suburb.name} and the wider ${suburb.region} area. Our Clayton showroom is ${seoContent?.distanceFromShowroom || 'nearby'}, and we offer free in-home measure and quote services for all ${suburb.name} residents.`,
    },
    {
      question: `How much do sheer curtains cost in ${suburb.name}?`,
      answer: `Sheer curtain prices in ${suburb.name} vary based on window size, fabric choice, heading style, and features like motorisation. For a standard 3-metre sliding door, expect to pay around $1,000 for S-fold sheer curtains in linen-look polyester, including measure and installation. Contact us on (03) 9544 4999 for a free, no-obligation quote.`,
    },
    {
      question: `What types of sheer curtains are most popular in ${suburb.name}?`,
      answer: `S-fold sheer curtains in white or off-white linen blends are by far the most popular choice in ${suburb.name}. Many homeowners also choose pure linen sheers for a natural, organic look, or linen-look polyester for a budget-friendly, low-maintenance alternative. All options are available at our Clayton showroom.`,
    },
    {
      question: `Can I get motorised sheer curtains in ${suburb.name}?`,
      answer: `Absolutely! All sheer curtains — whether S-fold, pencil pleat, or pinch pleat — can be motorised. Control them with a remote, app, or voice command via Siri, Alexa or Google Home. Battery and hardwired options are available from Somfy & Acmeda. We organise the electrician for hardwired installations.`,
    },
    {
      question: `Can I visit your showroom to see sheer curtains before buying?`,
      answer: `Yes! Our Clayton showroom at 46-50 Buckland Street is ${seoContent?.distanceFromShowroom || 'conveniently close to'} ${suburb.name}. Visit us Monday–Friday 9am–5pm or Sunday 9am–1pm to see our full range including an 8-metre motorised S-fold display. You can also book a showroom visit online.`,
    },
    {
      question: `Are sheer curtains still in style for 2025?`,
      answer: `Yes — absolutely. Sheer curtains are here to stay. Almost every window needs daytime privacy or sun protection, and sheer curtains offer both with effortless elegance, soft light diffusion, and a timeless, layered look. White S-fold sheers in linen blends remain the most sought-after choice in ${suburb.name} and across Melbourne.`,
    },
    {
      question: `What fabric should I choose for sheer curtains in ${suburb.name}?`,
      answer: `It depends on your priorities. Pure linen offers natural beauty but requires more care. Linen blends give you the linen look with added durability — our most popular choice. Linen-look polyester is budget-friendly and low-maintenance, ideal for sun-facing windows. Visit our Clayton showroom to feel the fabrics in person.`,
    },
  ];

  // JSON-LD
  useEffect(() => {
    const siteUrl = "https://tiptopblinds.com.au";
    const suburbGeo = getSuburbGeo(suburb.slug);
    const pageUrl = `${siteUrl}/service-areas/${suburb.slug}/sheer-curtains`;
    const businessId = `${siteUrl}/#business`;
    const localBranchId = `${pageUrl}#localbusiness`;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        // Parent business (showroom) — anchored to Clayton
        {
          "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
          "@id": businessId,
          "name": "Tip Top Blinds",
          "description": `Family-owned curtains, blinds, shutters & awnings showroom in Clayton, servicing ${suburb.name} and across south-east Melbourne for over 65 years.`,
          "url": `${siteUrl}/`,
          "telephone": "(03) 9544 4999",
          "email": "info@tiptopblinds.com.au",
          "image": `${siteUrl}/og-image.jpg`,
          "logo": `${siteUrl}/og-image.jpg`,
          "address": { "@type": "PostalAddress", "streetAddress": "46-50 Buckland Street", "addressLocality": "Clayton", "addressRegion": "VIC", "postalCode": "3168", "addressCountry": "AU" },
          "geo": { "@type": "GeoCoordinates", "latitude": SHOWROOM_GEO.latitude, "longitude": SHOWROOM_GEO.longitude },
          "hasMap": "https://www.google.com/maps?cid=14086312263263680400",
          "priceRange": "$$",
          "currenciesAccepted": "AUD",
          "paymentAccepted": "Cash, Credit Card, EFT",
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:00", "closes": "17:00" },
            { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "13:00" },
          ],
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.3", "reviewCount": "200", "bestRating": "5" },
          "sameAs": [
            "https://www.facebook.com/tiptopblinds",
            "https://www.instagram.com/tiptopblinds",
            "https://www.google.com/maps?cid=14086312263263680400",
          ],
        },
        // Suburb-specific service-area branch — anchored to the suburb itself
        {
          "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
          "@id": localBranchId,
          "name": `Tip Top Blinds — Sheer Curtains ${suburb.name}`,
          "description": `Sheer curtains supplied and installed in ${suburb.name} ${suburb.postcode}. S-fold, linen, motorised & double sheer curtains. Free in-home measure & quote across ${suburb.region}.`,
          "url": pageUrl,
          "telephone": "(03) 9544 4999",
          "image": `${siteUrl}/og-image.jpg`,
          "parentOrganization": { "@id": businessId },
          "address": { "@type": "PostalAddress", "streetAddress": "46-50 Buckland Street", "addressLocality": "Clayton", "addressRegion": "VIC", "postalCode": "3168", "addressCountry": "AU" },
          "geo": { "@type": "GeoCoordinates", "latitude": suburbGeo.latitude, "longitude": suburbGeo.longitude },
          "hasMap": `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${suburb.name} VIC ${suburb.postcode}`)}`,
          "areaServed": [
            { "@type": "City", "name": suburb.name, "containedInPlace": { "@type": "AdministrativeArea", "name": "Victoria" }, "address": { "@type": "PostalAddress", "addressLocality": suburb.name, "addressRegion": "VIC", "postalCode": suburb.postcode, "addressCountry": "AU" } },
            { "@type": "GeoCircle", "geoMidpoint": { "@type": "GeoCoordinates", "latitude": suburbGeo.latitude, "longitude": suburbGeo.longitude }, "geoRadius": suburbGeo.radiusMeters },
          ],
          "priceRange": "$$",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.3", "reviewCount": "200", "bestRating": "5" },
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:00", "closes": "17:00" },
            { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "13:00" },
          ],
          "makesOffer": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": `S-Fold Sheer Curtains in ${suburb.name}` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": `Linen Sheer Curtains in ${suburb.name}` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": `Motorised Sheer Curtains in ${suburb.name}` } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": `Double (Sheer + Blockout) Curtains in ${suburb.name}` } },
          ],
        },
        // Service entity
        {
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          "name": `Sheer Curtains in ${suburb.name}`,
          "description": `Professional sheer curtain supply and installation in ${suburb.name}, VIC ${suburb.postcode}. S-fold, linen, motorised & double curtains. Free measure and quote.`,
          "provider": { "@id": localBranchId },
          "serviceType": "Sheer Curtains",
          "category": "Window Furnishings",
          "areaServed": [
            { "@type": "City", "name": suburb.name, "postalCode": suburb.postcode, "addressRegion": "VIC" },
            { "@type": "GeoCircle", "geoMidpoint": { "@type": "GeoCoordinates", "latitude": suburbGeo.latitude, "longitude": suburbGeo.longitude }, "geoRadius": suburbGeo.radiusMeters },
          ],
          "availableChannel": {
            "@type": "ServiceChannel",
            "serviceUrl": pageUrl,
            "servicePhone": "(03) 9544 4999",
            "availableLanguage": "en-AU",
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": `Sheer Curtains Range — ${suburb.name}`,
            "itemListElement": [
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "S-Fold Sheer Curtains", "description": "Contemporary uniform-wave heading style." } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Linen Sheer Curtains", "description": "Natural pure-linen and linen-blend fabrics." } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Motorised Sheer Curtains", "description": "Somfy & Acmeda motorisation, app & voice control." } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Double Curtains (Sheer + Blockout)", "description": "Layered sheer + blockout track systems." } },
            ],
          },
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteUrl}/` },
            { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": `${siteUrl}/service-areas` },
            { "@type": "ListItem", "position": 3, "name": suburb.name, "item": `${siteUrl}/service-areas/${suburb.slug}` },
            { "@type": "ListItem", "position": 4, "name": "Sheer Curtains", "item": pageUrl },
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

    document.title = `Sheer Curtains Shop ${suburb.name} ${suburb.postcode} | Curtains Store Near You | Tiptop Blinds`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', `Looking for a curtains shop near ${suburb.name}? Tiptop Blinds — Melbourne's local sheer curtains store with S-fold, linen & motorised options. Free measure. Call (03) 9544 4999.`);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${siteUrl}/service-areas/${suburb.slug}/sheer-curtains`);

    return () => {
      const s = document.getElementById('suburb-product-jsonld');
      if (s) s.remove();
    };
  }, [suburb, faqItems]);

  return (
    <Layout>
      <title>{`Sheer Curtains Shop ${suburb.name} ${suburb.postcode} | Curtains Store Near You | Tiptop Blinds`}</title>

      {/* ── HERO — identical to main sheer curtains page ── */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          <img
            src={heroBanner}
            alt={`Elegant sheer curtains in a ${suburb.name} home`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        <motion.div
          className="relative z-10 text-center px-6"
          style={{ opacity: heroOpacity }}
        >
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
            Sheer Curtains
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
      <SuburbBreadcrumb suburbName={suburb.name} suburbSlug={suburb.slug} productName="Sheer Curtains" />

      {/* ── TRUST BAR ── */}
      <div className="bg-primary py-4">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-primary-foreground/90">
            <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-accent" /><span className="text-sm">5 Year Warranty</span></div>
            <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-accent" /><span className="text-sm">Free {suburb.name} Installation</span></div>
            <div className="flex items-center gap-2"><Star className="w-4 h-4 text-accent" /><span className="text-sm">500+ 5-Star Reviews</span></div>
            <div className="flex items-center gap-2"><Home className="w-4 h-4 text-accent" /><span className="text-sm">70+ Years Experience</span></div>
          </div>
        </div>
      </div>

      {/* ── VIDEO CAROUSEL ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">Sheer Curtain Installations Near {suburb.name}</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* ── BLOCK 1: S-FOLD SHEER CURTAINS ── */}
      <AnimatedSection
        imageUrl={sfoldErcildoune}
        imagePosition="right"
        caption={`S-Fold Sheer Curtains • Near ${suburb.name}`}
      >
        <span className="label-uppercase block mb-4">Most Popular Style</span>
        <h2 className="heading-section text-foreground mb-6">
          S-Fold Sheer Curtains for <em className="italic">{suburb.name} Homes</em>
        </h2>
        <p className="text-body mb-6">
          S-fold sheer curtains are the most sought-after window furnishing choice for {suburb.name} homeowners. Named for the soft 'S' shape formed by the fabric, this heading style creates a uniform curve that gracefully falls from the ceiling to the floor. The clean, contemporary aesthetic makes S-fold sheers perfect for {suburb.name}'s mix of modern builds and renovated period homes.
        </p>
        <p className="text-body mb-6">
          S-fold sheer curtains can be hand traversed and manually operated or upgraded to motorised tracks that open and close at the touch of a button or voice command. They can stack to the left, right, or open from the centre — ideal for the wide expanses of glass found in many {suburb.name} living areas.
        </p>
        <p className="text-body mb-8">
          In 2025, S-fold sheer curtains remain incredibly popular across {suburb.name} and the wider {suburb.region} area. Popular fabrics like linen, linen blends and linen-look polyesters in shades of white, warm greys and earthy neutral tones are the sought-after choice for {suburb.name} interiors.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote in {suburb.name}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: WHITE SHEER CURTAINS ── */}
      <AnimatedSection
        imageUrl={sheerCurtainsWhite}
        imagePosition="left"
        className="bg-secondary"
        caption={`White Sheer Curtains • ${suburb.region}`}
      >
        <span className="label-uppercase block mb-4">Most Popular Choice</span>
        <h2 className="heading-section text-foreground mb-6">
          White Sheer Curtains – The Most Popular Look in <em className="italic">{suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          White sheer curtains continue to be {suburb.name}'s most sought-after window furnishing. Whether you're searching for white sheer curtains, white linen curtains, or the popular white S-fold curtains, shades of white remain the number one choice. White curtains make your {suburb.name} home feel brighter, bigger, cleaner and more open.
        </p>
        <p className="text-body mb-6">
          Especially when installed wall-to-wall and ceiling-to-floor, white sheers enhance the sense of space without competing with your décor. White works with any colour palette, so there's no need to worry about a colour that will date. In 2025, the most in-demand window treatment in {suburb.name} homes is white sheer curtains with an S-fold heading, in a textured linen or linen-blend fabric.
        </p>
        <p className="text-body mb-8">
          At Tiptop Blinds, we source hundreds of white sheer curtain fabrics, with each range typically including three white tones: a pearl or vanilla shade, a crisp chalk white, and a bright snow white. We usually recommend choosing a subdued white to promote a calm, restful space in your {suburb.name} home.
        </p>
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
          <p className="text-lg text-primary-foreground/80 mb-4">
            Our Clayton showroom is {seoContent?.distanceFromShowroom || 'conveniently close to'} {suburb.name}. Touch and feel our extensive fabric library. See our motorised 8-metre S-fold display in action.
          </p>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Open Monday–Friday 9am–5pm and Sunday 9am–1pm at 46-50 Buckland Street, Clayton.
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
      <AnimatedSection
        imageUrl={linenAlbertPark}
        imagePosition="right"
        caption="Pure Linen Sheers • Melbourne"
      >
        <span className="label-uppercase block mb-4">Natural Luxury</span>
        <h2 className="heading-section text-foreground mb-6">
          Linen Sheer Curtains for <em className="italic">{suburb.name} Homes</em>
        </h2>
        <p className="text-body mb-6">
          Pure linen is the most sought-after fabric for sheer curtains across {suburb.name} and greater Melbourne, favoured by interior designers, architects, and homeowners building or renovating. Linen curtains are made from natural flax fibres, offering a raw, organic beauty that no synthetic fabric can replicate.
        </p>
        <p className="text-body mb-6">
          Different linen fabrics vary in texture, weave, transparency, and how much they crease. Some of our favourite pure linen fabrics include James Dunlop Laconia Air, Warwick's Linea Portofino, and the divine Warwick Tiamo — all on display at our Clayton showroom, {seoContent?.distanceFromShowroom || 'close to'} {suburb.name}.
        </p>
        <p className="text-body mb-8">
          Because it's a natural fibre, linen costs more than linen-look polyester. We recommend pairing linen curtains with a motorised blockout roller blind to protect them and extend their life, particularly on north- or west-facing windows in {suburb.name}.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/products/curtains/sheer-curtains">
            View All Curtain Options
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 4: LINEN BLEND ── */}
      <AnimatedSection
        imageUrl={linenBlend1}
        imagePosition="left"
        className="bg-secondary"
        caption="Linen Blend Sheers • Melbourne"
      >
        <span className="label-uppercase block mb-4">Best Value</span>
        <h2 className="heading-section text-foreground mb-6">
          Linen Blend Sheer Curtains – <em className="italic">The Most Popular Choice in {suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          Linen blend fabrics are by far the most popular choice for sheer curtains among {suburb.name} homeowners, designers, and architects. These fabrics offer the best of both worlds — the organic texture and sophistication of pure linen, with the added benefit of durability, stability, and a more accessible price point.
        </p>
        <p className="text-body mb-6">
          Achieve the look of a linen S-fold curtain — including the soft drape, natural crease and depth of colour — without the maintenance concerns or higher cost of pure linen.
        </p>
        <div className="bg-background p-6 rounded-sm mb-8">
          <p className="text-sm font-medium text-foreground mb-2">Featured in our Clayton Showroom:</p>
          <p className="text-muted-foreground text-sm">
            Zepel's Allusion cascading from a cathedral-height angled ceiling with a deep 20cm hem — puddled to perfection. Available in 20+ colours.
          </p>
        </div>
        <Button asChild variant="premium">
          <Link to="/contact">
            Get a Free Quote in {suburb.name}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 5: LINEN-LOOK POLYESTER ── */}
      <AnimatedSection
        imageUrl={linenLookMolesworth}
        imagePosition="right"
        caption={`Linen-Look Polyester • ${suburb.region}`}
      >
        <span className="label-uppercase block mb-4">Affordable Elegance</span>
        <h2 className="heading-section text-foreground mb-6">
          Linen-Look Polyester Sheer Curtains – <em className="italic">Affordable Elegance for {suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          For {suburb.name} homeowners wanting the look of linen sheer curtains — natural, textured, and elegant — without the price tag of pure linen, polyester linen-look sheers are the ideal solution. These low-maintenance, washable, and budget-friendly fabrics come in countless options.
        </p>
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
                Motorised Sheer Curtains for <em className="italic">{suburb.name} Homes</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                At Tiptop Blinds, all curtains can be motorised, transforming them into electric curtains. With a simple remote, app, or voice command via Siri, Alexa or Google Home, your motorised sheers glide open or closed effortlessly — perfect for the modern {suburb.name} lifestyle.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Motorised curtains are also energy-efficient, helping regulate temperature in your {suburb.name} home. They're especially ideal for double-height windows, void areas, and hard-to-reach spaces.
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
              <VideoSection videoId="rIRdHoFX4TQ" title={`Motorised Sheer Curtains ${suburb.name}`} />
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

      {/* ── BLOCK 7: DOUBLE CURTAINS ── */}
      <DualImageSection
        image1={doubleCurtains1}
        image2={blockoutRoller2}
        imagePosition="right"
        className="bg-secondary"
      >
        <span className="label-uppercase block mb-4">Day & Night Privacy</span>
        <h2 className="heading-section text-foreground mb-6">
          Double Curtains – Sheer & Blockout for <em className="italic">{suburb.name} Bedrooms</em>
        </h2>
        <p className="text-body mb-6">
          Double curtains — combining a sheer curtain with a blockout curtain — offer the ultimate flexibility for {suburb.name} homes. During the day, the sheer curtain filters soft light and provides privacy. At night, the blockout curtain glides across for complete darkness.
        </p>
        <p className="text-body mb-8">
          We can design the perfect double curtain system for your {suburb.name} home, whether it's a master bedroom, living area, or home theatre. Two separate tracks, a single dual-glider track, or sheer in front with blockout drapes behind — we tailor it to your space.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Explore Double Curtain Options
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 8: SHEERS + BLOCKOUT ROLLER BLINDS ── */}
      <AnimatedSection
        imageUrl={blockoutCurtains1}
        imagePosition="left"
        caption={`Sheers & Blockout Rollers • ${suburb.region}`}
      >
        <span className="label-uppercase block mb-4">{suburb.name}'s Favourite Combo</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains with Blockout Roller Blinds – <em className="italic">The Most Popular Combination</em>
        </h2>
        <p className="text-body mb-6">
          Sheer curtains paired with blockout roller blinds have become the most popular window furnishing combination in {suburb.name} homes. Sheer curtains provide daytime privacy and soft diffused natural light — but they become transparent at night when lights are on inside.
        </p>
        <p className="text-body mb-6">
          That's where blockout roller blinds come in. Discreetly positioned behind the sheer curtain, blockout roller blinds are lowered in the evenings or when heat and sun protection are needed. During the day, they fully retract and can disappear entirely.
        </p>
        <p className="text-body mb-8">
          Roller blinds are also highly economical and can be motorised for as little as $250 per blind — offering added comfort in {suburb.name} bedrooms and living areas.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to={`/service-areas/${suburb.slug}/roller-blinds`}>
            View Roller Blinds in {suburb.name}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 9: CURVED TRACKS ── */}
      <AnimatedSection
        imageUrl={curvedTrack2}
        imagePosition="right"
        caption="Curved & Bent Tracks • Melbourne"
        className="bg-background"
        imageClassName="object-top"
        imageBackground
      >
        <span className="label-uppercase block mb-4">2025 Trend</span>
        <h2 className="heading-section text-foreground mb-6">
          Curved & Bent Curtain <em className="italic">Tracks</em>
        </h2>
        <p className="text-body mb-6">
          Curves are everywhere in 2025 design. When your {suburb.name} home architecture leans into curves, your window furnishings should follow suit. Even in homes without curved walls, adding a curved curtain in the corner can soften the space — especially when paired with S-fold sheer curtains.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds, we custom-bend curtain tracks to perfectly follow the shape of your space. Whether it's a single bend for a corner, a double curve for a wall-to-wall curtain, or a pair of tracks for sheer and blockout — we can shape it to suit your {suburb.name} home.
        </p>
        <p className="text-body mb-8">
          Curved curtain tracks can also be motorised for seamless operation, and recessed into the ceiling for a truly elevated finish.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">Design Your Curved Track <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 10: BAY & BOX WINDOWS ── */}
      <DualImageSection
        image1={bayWindow1}
        image2={blockoutCurtains2}
        imagePosition="left"
        className="bg-secondary"
        imageBackground
      >
        <span className="label-uppercase block mb-4">Heritage & Classic Homes</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains for Bay & <em className="italic">Box Windows in {suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          Bay windows and box windows are iconic features in many period, art deco, and classic-style homes throughout {suburb.name} and the wider {suburb.region} area. At Tiptop Blinds, we treat them as the architectural hero of the space.
        </p>
        <p className="text-body mb-6">
          We specialise in designing sheer curtains for bay windows that work in harmony with both the architecture and interior decor. From curved tracks that follow the window shape to classic tiebacks and decorative rods — we tailor every detail for your {suburb.name} home.
        </p>
        <p className="text-body mb-8">
          When using curved tracks, the sheer curtains draw open and stack to the side. Alternatively, curtains can run across the full width of the room with the bay windows set behind them.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">Discuss Your Windows <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 11: VOID CURTAINS ── */}
      <DualImageSection
        image1={voidCurtains1}
        image2={voidCurtains2}
        imagePosition="right"
        caption="Void Curtains • Melbourne Projects"
      >
        <span className="label-uppercase block mb-4">Double-Height Spaces</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains in Voids: Making the Most of <em className="italic">Double-Height Spaces</em>
        </h2>
        <p className="text-body mb-6">
          Voids — those striking double-height spaces often found in two-storey {suburb.name} homes — offer the perfect opportunity to showcase sheer curtains. There's nothing quite like sheer S-fold curtains falling 5 or 6 metres from ceiling to floor to bring height and elegance to these spaces.
        </p>
        <p className="text-body mb-6">
          We always recommend motorising void curtains, and if you're building in {suburb.name}, reach out during the frame stage so your builder can rough in Molex cables — saving on electrical work later.
        </p>
        <p className="text-body mb-8">
          Access is handled with scaffolds available for hire. Vertical French seams in void curtains blend beautifully and add to the tailored, luxurious finish.
        </p>
        <Button asChild variant="premium">
          <Link to="/showroom">Plan Your Void Curtains <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 12: RECESSED PELMETS ── */}
      <AnimatedSection
        imageUrl={bathroomSheers2}
        imagePosition="left"
        className="bg-secondary"
      >
        <span className="label-uppercase block mb-4">Seamless Finish</span>
        <h2 className="heading-section text-foreground mb-6">
          Recessed Pelmets vs <em className="italic">Ceiling Mount Tracks</em>
        </h2>
        <p className="text-body mb-6">
          We recommend all sheer curtains in {suburb.name} homes be installed from ceiling to floor for a polished, elegant finish. There are three main methods:
        </p>
        <div className="space-y-4 mb-8">
          {[
            { title: "Ceiling Mount Track", desc: "Fixed directly to the ceiling, sits around 1cm below it. The most common and architectural method." },
            { title: "Wall-Mounted Track", desc: "For homes with decorative cornices, installed just beneath the cornice." },
            { title: "Recessed Pelmet", desc: "Built into the ceiling cavity during construction. The most bespoke, high-end solution." },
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
      </AnimatedSection>

      {/* ── BLOCK 13: COMMERCIAL ── */}
      <AnimatedSection
        imageUrl={commercialSheers}
        imagePosition="right"
        caption={`Commercial Sheers • ${suburb.region}`}
      >
        <span className="label-uppercase block mb-4">Commercial Projects</span>
        <h2 className="heading-section text-foreground mb-6">
          Sheer Curtains for <em className="italic">Commercial Spaces in {suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          From shopfronts to office fit-outs in {suburb.name}, sheer curtains are now a staple in modern commercial design. In retail spaces — fashion boutiques, hair salons, skin clinics — sheer curtains bring softness that enhances the customer experience.
        </p>
        <p className="text-body mb-8">
          Motorised sheer curtains are particularly popular in {suburb.name} commercial spaces, offering seamless operation across large spans of glass. We specialise in supplying and installing sheer curtains for a wide range of commercial settings.
        </p>
        <Button asChild variant="brass">
          <Link to="/contact">
            Enquire About Commercial Projects
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── TESTIMONIALS ── */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Customer Reviews</span>
            <h2 className="heading-section text-foreground mb-4">
              What {suburb.region} Customers Say
            </h2>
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
      <SuburbFAQ suburbName={suburb.name} suburbSlug={suburb.slug} region={suburb.region} productName="Sheer Curtains" distanceFromShowroom={seoContent?.distanceFromShowroom} />

      <ShowroomDistanceBlock suburb={suburb} shopLabel="Sheer Curtains Shop" productKeyword="sheer curtains" />

      {/* ── NEARBY SUBURBS (INTERNAL LINKING SEO) ── */}
      <NearbySuburbsBlock suburb={suburb} productSlug="sheer-curtains" productLabel="Sheer Curtains" />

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
              Sheer Curtains in {suburb.name} – <em className="font-serif">FAQs</em>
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
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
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
            <h2 className="heading-section text-foreground text-center mb-10">
              Other Curtain Products in {suburb.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((product) => (
                <Link
                  key={product.slug}
                  to={`/service-areas/${suburb.slug}/${product.slug}`}
                  className="group bg-background rounded-sm overflow-hidden shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors mb-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                    <span className="text-sm text-accent font-medium flex items-center gap-1">
                      View in {suburb.name} <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── NEARBY SUBURBS ── */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <h2 className="heading-section text-foreground text-center mb-10">
            Sheer Curtains in Nearby Suburbs
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {nearbySuburbs.map((s) => (
              <Link
                key={s.slug}
                to={`/service-areas/${s.slug}/sheer-curtains`}
                className="p-4 bg-secondary rounded-sm hover:bg-accent/10 transition-colors text-center group"
              >
                <p className="font-medium text-foreground group-hover:text-accent transition-colors">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.postcode}</p>
              </Link>
            ))}
          </div>
          {otherRegionSuburbs.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {otherRegionSuburbs.map((s) => (
                <Link
                  key={s.slug}
                  to={`/service-areas/${s.slug}/sheer-curtains`}
                  className="p-4 bg-secondary rounded-sm hover:bg-accent/10 transition-colors text-center group"
                >
                  <p className="font-medium text-foreground group-hover:text-accent transition-colors">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.postcode}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── BROCHURE LEAD CAPTURE ── */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 max-w-2xl">
          <BrochureLeadCapture />
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-uppercase block mb-4 text-accent">Ready to Transform Your {suburb.name} Home?</span>
            <h2 className="heading-section text-primary-foreground mb-6 max-w-2xl mx-auto">
              Book Your Free Measure & Quote in {suburb.name}
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Our expert team comes to your {suburb.name} home, measures every window, and provides a detailed quote — completely free and with no obligation.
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

      <CalendlyDialog />
    </Layout>
  );
};

export default SuburbSheerCurtainsTemplate;
