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
import { MotorisedBlindsOfferPopup } from "@/components/LazyPopups";
import RollerTypeProjects from "@/components/roller/RollerTypeProjects";

// Roller blind images (generic)
import motorisedRollerBlinds from "@/assets/roller-blinds/motorised-roller-blinds.jpg";
import lightFilteringRollerBlinds from "@/assets/roller-blinds/light-filtering-roller-blinds.jpg";
import showroomRollerBlinds from "@/assets/roller-blinds/showroom-roller-blinds.jpg";
import doubleRollerBlinds from "@/assets/roller-blinds/double-roller-blinds.jpg";
import duoComboSheers from "@/assets/roller-blinds/duo-combo-sheers.jpg";
import heroBannerFallback from "@/assets/roller-blinds/hero-banner.jpg";
import heroDoubleRollerBlinds from "@/assets/double-roller-blinds/hero-double-roller-blinds.jpg";

// Double roller blind images from live site
import qualityBlindsMelbourne from "@/assets/double-roller-blinds/quality-blinds-melbourne.jpg";
import contemporaryDesignMelbourne from "@/assets/double-roller-blinds/contemporary-design-melbourne.jpg";
import qualityProductsMelbourne from "@/assets/double-roller-blinds/quality-products-melbourne.jpg";
import newBlindsMelbourne from "@/assets/double-roller-blinds/new-blinds-melbourne.jpg";
import newBlindsMelbourne2 from "@/assets/double-roller-blinds/new-blinds-melbourne-2.jpg";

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
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Double roller blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Double Roller Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Double roller blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Double Roller Blinds • Melbourne Project"}</p>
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
        <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Double roller blinds")} className="w-full h-full object-cover" />
      </motion.div>
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-12" style={{ y: y2 }}>
        <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Double roller blinds")} className="w-full h-full object-cover" />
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

// Video section
const VideoSection = ({ videoId, title, className = "" }: { videoId: string; title: string; className?: string }) => (
  <YouTubeEmbed videoId={videoId} title={title} className={className} />
);

const doubleRollerBlindsJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Blinds", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Double Roller Blinds", "item": "https://tiptopblinds.com.au/products/blinds/double-roller-blinds" }] }, { "@type": "Product", "name": "Double Roller Blinds Melbourne", "description": "Premium double roller blinds combining blockout and sunscreen fabrics on one bracket. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tiptop Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "300", "highPrice": "1200" } }] };

const DoubleRollerBlindsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Double roller blinds combining sheer & blockout in one system. Custom made in Melbourne. Free measure & quote. Professional installation.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Double Roller Blinds Melbourne | Day & Night | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Double roller blinds combining sheer & blockout in one system. Custom made in Melbourne. Free measure & quote. Professional installation.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/blinds/double-roller-blinds");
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
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(doubleRollerBlindsJsonLd) }} />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={heroDoubleRollerBlinds} alt="Double roller blinds in a modern Melbourne home" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Double Roller Blinds
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BLOCK 1: COMBINE THE BEST OF BOTH WORLDS ── */}
      <AnimatedSection
        imageUrl={qualityBlindsMelbourne}
        imagePosition="right"
        caption="Double Roller Blinds • Melbourne Residence"
      >
        <span className="label-uppercase block mb-4">Ultimate Flexibility</span>
        <h2 className="heading-section text-foreground mb-6">
          Combine the Best of <em className="italic">Both Worlds</em>
        </h2>
        <p className="text-body mb-6">
          Enjoy ultimate flexibility and functionality when you choose a double roller blind for your space. This innovative system combines two roller blinds on one bracket to allow optimal day and night privacy, light control and thermal insulation without compromising on your design aesthetic.
        </p>
        <p className="text-body mb-6">
          Designed and manufactured in our Melbourne facility, our dual roller blinds can be custom made to suit any residential or commercial application where light control and privacy are essential. Whether you're outfitting a bedroom that needs complete darkness at night, or a living area that benefits from soft filtered light during the day, double roller blinds provide the perfect solution.
        </p>
        <p className="text-body mb-6">Compare <Link to="/products/blinds/blockout-blinds" className="underline">blockout roller blinds</Link> and <Link to="/products/blinds/sheer-roller-blinds" className="underline">sunscreen roller blinds</Link> in our <Link to="/products/blinds/roller-blinds" className="underline">roller blinds Melbourne</Link> range.</p>
        <SpecBox
          title="Double Roller Blind Features"
          items={[
            "Two blinds on one bracket system",
            "Sunscreen + blockout for day and night privacy",
            "Custom made in our Melbourne factory",
            "Suitable for residential and commercial applications",
            "Builder's range or designer fabrics",
            "Motorise one or both blinds",
          ]}
        />
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: EFFORTLESS LIGHT & PRIVACY CONTROL ── */}
      <AnimatedSection
        imageUrl={contemporaryDesignMelbourne}
        imagePosition="left"
        className="bg-secondary"
        caption="Double Roller Blinds • Light Control"
      >
        <span className="label-uppercase block mb-4">Day & Night Control</span>
        <h2 className="heading-section text-foreground mb-6">
          Effortless Light and <em className="italic">Privacy Control</em>
        </h2>
        <p className="text-body mb-6">
          Our double roller blinds are available in an extensive range of screening, light filtering and blockout combinations. Combine a screening fabric with a blockout fabric to reduce the sun's glare on your computer and TV screens during the day while allowing for total privacy and room darkening at night.
        </p>
        <p className="text-body mb-6">
          Select a light filtering and blockout double roller blind for privacy and soft filtered light during the day with full nighttime blackout. Light filtering and sunscreen double roller blinds allow you to maintain your view and enjoy the beauty of natural light, perfect for those casual living areas when total privacy isn't required.
        </p>
        <p className="text-body mb-8">
          The flexibility of a double roller blind system means you can tailor the combination to each room's specific needs — bedrooms benefit from blockout paired with light filtering, while kitchens and living rooms work beautifully with sunscreen and blockout pairings.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">
            Get a Free Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 3: ECO-FRIENDLY & SUSTAINABLE ── */}
      <AnimatedSection
        imageUrl={newBlindsMelbourne}
        imagePosition="right"
        caption="Double Roller Blinds • Energy Efficient"
      >
        <span className="label-uppercase block mb-4">Sustainability</span>
        <h2 className="heading-section text-foreground mb-6">
          Stylish, Eco-Friendly and <em className="italic">Sustainable Choices</em>
        </h2>
        <p className="text-body mb-6">
          Manage the thermal insulation and energy efficiency in your home or workspace with double roller blinds. Provide the optimal light in summer and winter while insulating your area from harsh UV rays with fabrics that provide light and glare reduction.
        </p>
        <p className="text-body mb-6">
          At Tiptop, our dual roller blinds are manufactured with fabrics that have superior heat and reflection properties, are fade resistant and will maintain an energy efficient environment, helping reduce power usage in residential and commercial properties.
        </p>
        <p className="text-body mb-8">
          We also offer the unique finishing detail of our fabric-wrapped bottom rail. Suitable for all transparency levels, they can be added to our double roller blind for the ultimate designer touch — a hallmark of Tiptop craftsmanship that sets our blinds apart from mass-produced alternatives.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Consultation
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 4: PERFECT FIT & MOTORISATION ── */}
      <DualImageSection
        image1={qualityProductsMelbourne}
        image2={newBlindsMelbourne2}
        imagePosition="right"
        caption="Motorised Double Roller Blinds"
      >
        <span className="label-uppercase block mb-4">Expert Installation</span>
        <h2 className="heading-section text-foreground mb-6">
          Ensure a Perfect Fit with <em className="italic">Expert Installation</em>
        </h2>
        <p className="text-body mb-6">
          Our team of experts will measure and install your window coverings to ensure the perfect fit every time. Whether you want to fit inside your window reveal or mount in a plaster pelmet to conceal a header, our technicians provide expert advice and an exact measure and fit, while they guide you through the selection process.
        </p>
        <p className="text-body mb-6">
          Our dedication to customer satisfaction is sealed by our Impeccable Fit Guarantee — if it's not right, we make it right.
        </p>
        <SpecBox
          title="Installation & Motorisation"
          items={[
            "Free professional measure and install",
            "Recess fit or face fit options",
            "Pelmet concealment for a clean finish",
            "Somfy or Acmeda motors available",
            "Battery or hardwired motorisation",
            "Control via smart devices, Alexa or Google Home",
          ]}
        />
        <Button asChild variant="premiumOutline">
          <Link to="/contact">
            Get a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 5: MOTORISATION ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Smart Home Ready</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Effortless <em className="italic">Motorisation</em>
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Tiptop offers the latest Somfy or Acmeda motors for the ultimate in affordable home automation. Light sensors and timers enable full control of the opening and closing of your blinds to enhance your busy lifestyle.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Control your window furnishings through Alexa or Google Home from your smartphone or our range of easy-to-use remotes. At Tiptop, we make opening and closing your blinds from any location simple and affordable.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8">
                With double roller blinds, you can choose to motorise one or both blinds independently, giving you granular control over light and privacy throughout the day. Battery-operated motors require no electrician, no hardwiring, and no drilling — charging is simple and only required every 4–6 months.
              </p>
              <Button asChild variant="brass" size="lg">
                <Link to="/contact">
                  Learn About Motorisation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div>
              <VideoSection videoId="rVfy5gXgwIA" title="Motorised Double Roller Blinds Melbourne" />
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

      {/* ── BLOCK 6: EXTENSIVE FABRICS ── */}
      <AnimatedSection
        imageUrl={showroomRollerBlinds}
        imagePosition="left"
        caption="Fabric Library • Clayton Showroom"
      >
        <span className="label-uppercase block mb-4">Endless Choices</span>
        <h2 className="heading-section text-foreground mb-6">
          Extensive Fabrics & <em className="italic">Finishes</em>
        </h2>
        <p className="text-body mb-6">
          You will be spoilt for choice with our large and luxurious selection of fabrics, tones, textures, hardware and finishes available to suit your needs. Choose from our wide selection of blockout, light filtering, sheer or sunscreen fabrics for your double roller blind.
        </p>
        <p className="text-body mb-6">
          Our extensive range of fabrics and finishes are sourced from local and international suppliers, allowing you to customise your project. Our expert team is passionate about helping you select the right fabric to fit and function perfectly in your home.
        </p>
        <p className="text-body mb-8">
          Visit our Clayton showroom to explore the full fabric library in person — feel the textures, see the colours in natural light, and compare transparency levels side by side. Our consultants will guide you through the selection process to ensure your double roller blinds perfectly complement your interior design.
        </p>
        <Button asChild variant="premium">
          <Link to="/showroom">
            Visit Our Showroom
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection imageUrl={heroBannerFallback} overlayText={true}>
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            See Our Double Roller Blind Display at the Clayton Showroom
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Visit our Inspiration Showroom for an immersive design experience, where you can explore the latest trends, customisable options and allow our expert consultants to bring your vision to life. See our double roller blind systems up close and experience the quality of our fabric-wrapped bottom rails firsthand.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="brass" size="lg" onClick={openCalendly}>
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 7: RELATED PRODUCTS ── */}
      <DualImageSection
        image1={qualityBlindsMelbourne}
        image2={contemporaryDesignMelbourne}
        imagePosition="right"
        caption="Double Roller Blinds & Sheer Curtains"
      >
        <span className="label-uppercase block mb-4">Melbourne's Best-Selling Combo</span>
        <h2 className="heading-section text-foreground mb-6">
          The Perfect Duo – Double Rollers with <em className="italic">Sheer Curtains</em>
        </h2>
        <p className="text-body mb-6">
          Elevate your Melbourne home with our best-selling combination of double roller blinds and S-fold sheer curtains, balancing practicality and luxury. The layered design softens interiors, filters natural light, and adds elegance, while double roller blinds provide complete privacy and light control day and night.
        </p>
        <p className="text-body mb-6">
          Installed wall-to-wall and floor-to-ceiling, sheer curtains create a sense of height and space, while roller blinds fit neatly in the reveal or on the architrave for a clean, minimalist finish. Choose from hundreds of fabrics, including premium and designer ranges, with textures, colours, and patterns that complement your sheers.
        </p>
        <p className="text-body mb-8">
          This combination also enhances insulation, keeping rooms comfortable through Melbourne's summers and winters — a truly complete window furnishing solution.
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
                <AccordionTrigger className="text-left text-base">What is a double roller blind?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  A double roller blind combines two roller blinds on the same bracket — typically a blockout blind and a sunscreen blind on the same window. During the day, you use the sunscreen blind to filter light and maintain views. At night, the blockout blind provides full privacy and darkness. It's Melbourne's most popular window furnishing combination.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-left text-base">What fabric combinations are available for double roller blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We offer three main combinations: sunscreen + blockout for daytime views with nighttime privacy, light filtering + blockout for soft diffused light with full blackout, and sunscreen + light filtering for casual spaces where total blockout isn't needed. Each combination can be customised with hundreds of fabrics in various colours, textures, and transparency levels.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-left text-base">Can double roller blinds be motorised?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — you can motorise one or both blinds in your double roller system. Battery-operated motors start from $120 per blind and require no electrician or hardwiring. Hardwired motors start from $250. Both options can be controlled via remote, smartphone, or smart home systems like Alexa and Google Home.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-left text-base">How are double roller blinds installed?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Double roller blinds use a special dual bracket that holds both blinds on the same mounting point. They can be installed inside the window reveal (recess fit) for a clean, minimal look, or face-fitted outside the window for maximum coverage. They can also be concealed in a plaster pelmet for a seamless, built-in appearance.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger className="text-left text-base">Are double roller blinds energy efficient?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — double roller blinds provide excellent thermal insulation. The sunscreen layer reduces heat gain in summer by blocking UV rays, while the blockout layer adds an insulating barrier in winter. This dual-layer system can significantly reduce energy consumption and lower heating and cooling costs throughout the year.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger className="text-left text-base">Do you manufacture double roller blinds in Melbourne?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — all our double roller blinds are manufactured in our Clayton factory, which has been producing high-quality window furnishings for over 70 years. Manufacturing locally means faster turnaround times, better quality control, and the ability to produce custom sizes. We also offer factory tours from our Clayton showroom.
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
                name: "What is a double roller blind?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A double roller blind combines two roller blinds on the same bracket — typically a blockout blind and a sunscreen blind. During the day, you use the sunscreen blind to filter light. At night, the blockout blind provides full privacy and darkness.",
                },
              },
              {
                "@type": "Question",
                name: "Can double roller blinds be motorised?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes — you can motorise one or both blinds. Battery-operated motors start from $120 per blind. Hardwired motors start from $250. Both can be controlled via remote, smartphone, or smart home systems.",
                },
              },
              {
                "@type": "Question",
                name: "Do you manufacture double roller blinds in Melbourne?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes — all our double roller blinds are manufactured in our Clayton factory, which has been producing high-quality window furnishings for over 70 years.",
                },
              },
            ],
          }),
        }}
      />

      <RollerTypeProjects types={["double"]} typeLabel="double roller blind" pagePath="/products/blinds/double-roller-blinds" />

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
      <CalendlyDialog />
      <MotorisedBlindsOfferPopup triggerDelay={3000} />
    </Layout>
  );
};

export default DoubleRollerBlindsPage;
