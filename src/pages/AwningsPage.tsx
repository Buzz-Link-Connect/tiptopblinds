import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Truck, Sun, Wind, Zap, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import SuburbLinksSection from "@/components/SuburbLinksSection";

// Images
import heroAwnings from "@/assets/awnings/hero-awnings-legacy.jpg?responsive";
import heroAwningsMobile from "@/assets/awnings/hero-awnings-mobile.jpg?responsive";
import sunProtectionAwning from "@/assets/awnings/sun-protection-awning.jpg";
import shopfrontAwnings from "@/assets/awnings/shopfront-awnings.jpg";
import windowAwnings from "@/assets/awnings/window-awnings.jpg";
import foldingArmAwnings from "@/assets/awnings/folding-arm-awnings.jpg";
import zipscreenAwning from "@/assets/awnings/zipscreen-awning.jpg";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";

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
        <div className="container mx-auto px-0 lg:px-8">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Awnings • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0 lg:pt-8">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Awnings • Melbourne Project"}</p>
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

const awningsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" },
        { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://tiptopblinds.com.au/products" },
        { "@type": "ListItem", "position": 3, "name": "Awnings", "item": "https://tiptopblinds.com.au/products/awnings" }
      ]
    },
    {
      "@type": "Product",
      "name": "Awnings Melbourne",
      "description": "Premium folding arm awnings, window awnings and outdoor blinds. UV protection and weather resistance, custom made and professionally installed across Melbourne.",
      "brand": { "@type": "Brand", "name": "Tip Top Blinds" },
      "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "400", "highPrice": "3000", "offerCount": "5" },
      "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" }
    }
  ]
};

const AwningsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(awningsJsonLd);
    script.id = "awnings-jsonld";
    document.head.appendChild(script);
    return () => { document.getElementById("awnings-jsonld")?.remove(); };
  }, []);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const faqs = [
    {
      q: "What types of awnings does Tiptop Blinds offer?",
      a: "We offer a comprehensive range including folding arm awnings, zipscreen awnings, shopfront awnings, window awnings (auto awnings, fixed-guide, straight drop, and wire guided), pivot arm awnings, and Dutch hood awnings. Each type is designed for specific applications and can be customised to suit your property.",
    },
    {
      q: "How much do awnings cost in Melbourne?",
      a: "Awning prices vary depending on the type, size, and fabric chosen. Traditional window awnings start from around $400, while folding arm awnings and zipscreen systems start from approximately $1,500. All our awnings are manufactured in our Clayton factory and supplied factory-direct for competitive pricing. Contact us for a free measure and quote.",
    },
    {
      q: "Can awnings be motorised?",
      a: "Yes! Most of our awning systems can be motorised using Somfy or Alpha motors. Motorised awnings can be controlled via remote, smartphone app, Google Home, or Alexa. We also offer sun and wind sensors for fully automated operation — your awnings will extend and retract based on weather conditions.",
    },
    {
      q: "Are awnings effective for reducing energy bills?",
      a: "Absolutely. External awnings are one of the most effective ways to reduce cooling costs. By blocking the sun's rays before they reach your windows, awnings can reduce indoor temperatures by up to 15°C and cut cooling energy costs by up to 60%. They're especially effective on north and west-facing windows.",
    },
    {
      q: "What fabrics are available for awnings?",
      a: "We offer thousands of fabric options including acrylic, mesh, and canvas materials. Choose from solid colours, stripes, patterns, and various transparency levels — from full blockout to 95% UV protection with maintained visibility. All our outdoor fabrics are UV-resistant and weather-resistant for long-lasting performance.",
    },
    {
      q: "Can you install shopfront awnings for my business?",
      a: "Yes. We specialise in commercial shopfront awnings that transform the look of any business while providing sun and rain protection. Our shopfront awnings can be customised with your logo and branding, and we offer competitive pricing with the option to re-cloth existing awning frames.",
    },
    {
      q: "How long do awnings last?",
      a: "With proper care, our awnings are built to last 10–15 years or more. We use premium UV-resistant acrylic fabrics and powder-coated aluminium hardware. All awnings come with a 5-year warranty covering both materials and installation. Regular cleaning and retraction during severe weather will maximise their lifespan.",
    },
  ];


  useEffect(() => {
    const pageTitle = "Awnings Melbourne | Window & Outdoor | Tip Top Blinds";
    const pageUrl = "https://tiptopblinds.com.au/products/awnings";
    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Quality awnings for Melbourne homes. Window awnings, folding arm & outdoor options. UV protection & shade. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Quality awnings for Melbourne homes. Window awnings, folding arm & outdoor options. UV protection & shade. Free measure & quote.");
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', pageUrl);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', pageUrl);

    const faqLd = document.createElement("script");
    faqLd.type = "application/ld+json";
    faqLd.id = "awnings-faq-jsonld";
    faqLd.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
    document.head.appendChild(faqLd);

    return () => {
      document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne";
      document.getElementById("awnings-faq-jsonld")?.remove();
      if (ogUrl) ogUrl.setAttribute('content', "https://tiptopblinds.com.au");
    };
  }, []);


  return (
    <Layout>
      {/* SEO */}
      <title>Awnings Melbourne | Folding Arm, Zipscreen & Shopfront Awnings | Tiptop Blinds</title>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 25, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <picture className="hidden md:block w-full h-full">
            {Object.entries(heroAwnings.sources).map(([type, srcSet]) => (
              <source key={type} type={`image/${type}`} sizes="100vw" srcSet={srcSet} />
            ))}
            <img src={heroAwnings.img.src} width={heroAwnings.img.w} height={heroAwnings.img.h} alt="Stylish awning installation on a Melbourne home" className="w-full h-full object-cover object-left" fetchPriority="high" />
          </picture>
          <picture className="block md:hidden w-full h-full">
            {Object.entries(heroAwningsMobile.sources).map(([type, srcSet]) => (
              <source key={type} type={`image/${type}`} sizes="100vw" srcSet={srcSet} />
            ))}
            <img src={heroAwningsMobile.img.src} width={heroAwningsMobile.img.w} height={heroAwningsMobile.img.h} alt="Stylish awning installation on a Melbourne home" className="w-full h-full object-cover object-center" fetchPriority="high" />
          </picture>
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Awnings
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BLOCK 1: ARCHITECTURAL STYLE ── */}
      <AnimatedSection
        imageUrl={heroAwnings.img.src}
        imagePosition="left"
        caption="External Awning • Melbourne Residence"
      >
        <span className="label-uppercase block mb-4">Eco-Friendly Shading</span>
        <h2 className="heading-section text-foreground mb-6">
          Architectural Style with Sun-Blocking <em className="italic">Functionality</em>
        </h2>
        <p className="text-body mb-6">
          Awnings have evolved to suit a full range of modern, traditional and architectural styles. Tiptop awnings are the ultimate eco-friendly addition to your home. Our awnings are designed and manufactured to suit the Melbourne climate in a wide selection of fabrics and transparency levels.
        </p>
        <p className="text-body mb-6">
          The wide array of options available ensure no matter your budget or style, Tiptop has an awning that will externally shade your windows and prevent the sun's penetrative rays from heating your home. From sleek zipscreen systems to classic folding arm designs, every awning is crafted in our Clayton factory to the highest standards.
        </p>
        <p className="text-body mb-6">
          External awnings are one of the most energy-efficient window treatments available, blocking heat before it reaches the glass. This can reduce indoor temperatures by up to 15°C and slash your cooling bills by up to 60% — making them both a stylish and practical investment for any Melbourne property.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Factory-direct pricing",
            "UV-resistant fabrics",
            "Manual or motorised",
            "5 year warranty",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
        <Button asChild variant="premium" className="mt-8">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: SUN PROTECTION ── */}
      <DualImageSection
        image1={sunProtectionAwning}
        image2={zipscreenAwning}
        imagePosition="right"
        caption="External Awnings • UV Protection"
      >
        <span className="label-uppercase block mb-4">Sun Protection</span>
        <h2 className="heading-section text-foreground mb-6">
          Sun Protection Without Compromising <em className="italic">the View</em>
        </h2>
        <p className="text-body mb-6">
          External awnings and zip screens provide the highest level of sun protection and shade, as they protect the glass from the sun's rays before it enters your home. With an array of transparency levels available, you can opt for 95% UV blockout without compromising your visibility.
        </p>
        <p className="text-body mb-6">
          Perfect for west-facing windows with garden, pool or beach views, you can now enjoy your view all year round without compromising the thermal properties of your home. External awnings are available using spring-loaded manual operation or as a fully retractable system so you can have full control over the sun entering your space and keep your electrical bills down.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">95% UV Blockout</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Wind Resistant</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Energy Efficient</span>
          </div>
        </div>
      </DualImageSection>

      {/* ── BLOCK 3: ZIPSCREEN AWNINGS ── */}
      <AnimatedSection
        imageUrl={zipscreenAwning}
        imagePosition="right"
        caption="Zipscreen Awning • Contemporary Design"
      >
        <span className="label-uppercase block mb-4">Architectural Solutions</span>
        <h2 className="heading-section text-foreground mb-6">
          Available in a Range of <em className="italic">Architectural Solutions</em>
        </h2>
        <p className="text-body mb-6">
          Zipscreen awnings from Tiptop Blinds offer a stylish and functional solution for modern homes, providing an architectural approach to blocking out the harsh Melbourne sun. Designed with a cassette housing and two side channels, these vertical awnings glide effortlessly up and down, enhancing the aesthetic appeal of your home while protecting against sun and heat, especially on north and west-facing windows.
        </p>
        <p className="text-body mb-6">
          Available in contemporary colour options, zipscreen awnings can be customised and powder-coated to match your exterior facade. The transparent mesh fabric allows natural light to filter through without compromising views, maintaining a bright, airy feel. Whether manual or motorised, these awnings offer convenience and sophistication.
        </p>
        <p className="text-body mb-6">
          Equipped with the latest smart technology, your zipscreen awnings can be synced with your smart devices to automatically adjust throughout the day, protecting your space and furniture from UV damage while elevating the look of your home.
        </p>
      </AnimatedSection>

      {/* ── BLOCK 4: WINDOW AWNINGS ── */}
      <DualImageSection
        image1={windowAwnings}
        image2={shopfrontAwnings}
        imagePosition="left"
        caption="Window & Shopfront Awnings • Melbourne"
      >
        <span className="label-uppercase block mb-4">Window Awnings</span>
        <h2 className="heading-section text-foreground mb-6">
          Window <em className="italic">Awnings</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop Blinds offers a comprehensive range of traditional window awnings, designed to suit every type of home. Our cost-effective auto awnings are manually operated and ideal for ground floor windows, providing excellent sun and heat protection at an affordable price.
        </p>
        <p className="text-body mb-6">
          For first-floor or hard-to-reach windows, our fixed-guide awnings can be motorised for ease or operated with a cable. The straight drop awnings offer a unique vertical retraction and are secured with a carabiner or dog clip, providing a simple and sturdy solution for sun protection.
        </p>
        <p className="text-body mb-6">
          For a modern twist, our wire guided awnings feature a stainless steel wire system, offering smooth operation and a contemporary look. Choose from thousands of fabrics, from traditional black & white or textured solid colours to vintage stripes and patterns, and a wide range of powder-coated hardware colours to match your home's aesthetic perfectly.
        </p>
      </DualImageSection>

      {/* ── BLOCK 5: FOLDING ARM AWNINGS ── */}
      <AnimatedSection
        imageUrl={foldingArmAwnings}
        imagePosition="left"
        caption="Folding Arm Awning • Outdoor Entertaining"
      >
        <span className="label-uppercase block mb-4">Folding Arm</span>
        <h2 className="heading-section text-foreground mb-6">
          Folding Arm <em className="italic">Awnings</em>
        </h2>
        <p className="text-body mb-6">
          Folding arm awnings are the ideal solution for outdoor spaces such as patios, balconies and terraces that require shade and protection from the elements. Folding arm awnings fully retract when not in use, allowing full view and natural light when not requiring shade.
        </p>
        <p className="text-body mb-6">
          Whether manual or motorised, folding arm awnings extend horizontally using arms that fold back, providing adjustable shade to cover the necessary area. You can operate your folding arm awning using a remote control, smart device or hand crank if manual.
        </p>
        <p className="text-body mb-6">
          There are two types — standard and cassette. Standard awnings have an exposed mechanism and a straight edge or scalloped valance. Cassette awnings feature a protective casing that fully encases and covers the awning's mechanism, fabric and arms, making it a more sleek, modern option with added durability. At Tiptop Blinds we offer a wide range of UV-resistant and weather-resistant acrylic fabrics to suit your outdoor aesthetic.
        </p>
        <p className="text-body mb-6">
          Browse our complete range of <Link to="/products/awnings/folding-arm-awnings" className="underline hover:text-primary">folding arm awnings Melbourne</Link> homeowners trust — including Feng, Shan, Edge, Kumo and Piuma models, manufactured in our Clayton factory.
        </p>
        <Button asChild variant="premium" className="mt-8">
          <Link to="/products/awnings/folding-arm-awnings">
            Discover Folding Arm Awnings
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 6: SHOPFRONT AWNINGS ── */}
      <AnimatedSection
        imageUrl={shopfrontAwnings}
        imagePosition="right"
        caption="Shopfront Awning • Commercial Installation"
      >
        <span className="label-uppercase block mb-4">Commercial</span>
        <h2 className="heading-section text-foreground mb-6">
          Shopfront <em className="italic">Awnings</em>
        </h2>
        <p className="text-body mb-6">
          Our wide range of high-quality durable shopfront awnings transform the look of any commercial space, making the business stand out while providing coverage, sun and rain protection to both customers and goods. Shopfront awnings also stop harmful UV rays from reaching merchandise, preventing fading and discoloration.
        </p>
        <p className="text-body mb-6">
          Whether you are aiming to create a striking street presence, kerb appeal or simply looking for a practical shade solution, Tiptop Blinds' shopfront awnings combine style and functionality that elevate a storefront. Manufactured onsite in our Clayton factory, they're crafted from premium materials that last for years.
        </p>
        <p className="text-body mb-6">
          Choose from a range of designs and fabrics like the popular black & white stripe or scalloped valance. Fully customisable, we can add your logo for enhanced brand visibility. We also offer the option to re-cloth and upgrade existing shopfront awnings if you're renovating or taking over a business.
        </p>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection
        imageUrl={showroomHeroBanner}
        overlayText
        className="my-0"
      >
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-primary-foreground/80">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Experience Our Awnings at Our <em className="italic">Showroom</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Visit our state-of-the-art showroom in Clayton to see our full range of awnings on display. Our expert consultants will guide you through the options and help you find the perfect shading solution for your property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="brass" size="xl" onClick={openCalendly}>
                Book a Showroom Visit
                <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">
                Request a Home Consultation
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── TESTIMONIALS ── */}
      {testimonials.length > 0 && (
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="label-uppercase block mb-4">Testimonials</span>
            <h2 className="heading-section text-foreground">
              What Our Clients <em className="italic">Say</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </AnimatedSection>
      )}

      {/* ── FAQ ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Common Questions</span>
            <h2 className="heading-section text-foreground">
              Awnings <em className="italic">FAQs</em>
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-base font-medium">
                  <span className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    {faq.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pl-8">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>

      {/* ── FINAL CTA ── */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section mb-6">
            Ready to Transform Your <em className="italic">Outdoor Space?</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Get a free measure and quote for awnings. Factory-direct pricing, expert installation, and a 5-year warranty on all awning systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <a href="tel:0395444999">
                Call (03) 9544 4999
              </a>
            </Button>
          </div>
          <p className="mt-8 text-sm text-primary-foreground/70">
            Looking for fully-enclosed wind-rated outdoor blinds?{" "}
            <Link to="/products/outdoor/zipscreens" className="underline underline-offset-4 hover:text-primary-foreground">
              See our Zipscreen Blinds Melbourne
            </Link>{" "}
            range.
          </p>
        </div>
      </section>

      {/* FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
      <SuburbLinksSection productSlug="awnings" productName="Awnings" />
      <CalendlyDialog />
    </Layout>
  );
};

export default AwningsPage;
