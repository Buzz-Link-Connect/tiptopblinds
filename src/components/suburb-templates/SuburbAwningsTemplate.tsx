import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Phone, Star, Home, Shield, Truck, Sun, Wind, Zap, HelpCircle } from "lucide-react";
import { useEffect, useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import TestimonialCard from "@/components/TestimonialCard";
import { getSuburbTestimonials } from "@/data/testimonials";
import { getSuburbProductContent } from "@/data/suburbSeoContent";
import { getAllSuburbs } from "@/data/serviceAreas";
import { productCategories } from "@/data/products";
import BrochureLeadCapture from "@/components/BrochureLeadCapture";
import ShowroomDistanceBlock from "@/components/ShowroomDistanceBlock";
import NearbySuburbsBlock from "@/components/NearbySuburbsBlock";
import SuburbBreadcrumb from "@/components/SuburbBreadcrumb";
import SuburbFAQ from "@/components/SuburbFAQ";

// Images — same as AwningsPage
import heroAwnings from "@/assets/awnings/hero-awnings-legacy.jpg";
import heroAwningsMobile from "@/assets/awnings/hero-awnings-mobile.jpg";
import sunProtectionAwning from "@/assets/awnings/sun-protection-awning.jpg";
import shopfrontAwnings from "@/assets/awnings/shopfront-awnings.jpg";
import windowAwnings from "@/assets/awnings/window-awnings.jpg";
import foldingArmAwnings from "@/assets/awnings/folding-arm-awnings.jpg";
import zipscreenAwning from "@/assets/awnings/zipscreen-awning.jpg";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";

// Animated section — identical to AwningsPage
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

// Dual image section — identical to AwningsPage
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

interface SuburbData {
  name: string;
  slug: string;
  postcode: string;
  region: string;
}

const SuburbAwningsTemplate = ({ suburb }: { suburb: SuburbData }) => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = useMemo(() => getSuburbTestimonials(), []);
  const seoContent = getSuburbProductContent(suburb.slug, "folding-arm-awnings");

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Nearby suburbs
  const allSuburbs = getAllSuburbs();
  const nearbySuburbs = allSuburbs.filter(s => s.region === suburb.region && s.slug !== suburb.slug).slice(0, 6);

  // Related awning products
  const awningCategory = productCategories.find(c => c.slug === "awnings");
  const relatedProducts = awningCategory?.subProducts.slice(0, 4) || [];

  const faqs = [
    {
      q: `What types of awnings do you install in ${suburb.name}?`,
      a: `We offer a comprehensive range of awnings for ${suburb.name} homes including folding arm awnings, zipscreen awnings, window awnings (auto, fixed-guide, straight drop, and wire guided), pivot arm awnings, and Dutch hood awnings. Each type is designed for specific applications and can be customised to suit your property.`,
    },
    {
      q: `How much do awnings cost in ${suburb.name}?`,
      a: `Awning prices in ${suburb.name} vary depending on the type, size, and fabric chosen. Traditional window awnings start from around $400, while folding arm awnings and zipscreen systems start from approximately $1,500. All our awnings are manufactured in our Clayton factory for competitive factory-direct pricing. Contact us for a free measure and quote.`,
    },
    {
      q: `Can awnings be motorised for ${suburb.name} homes?`,
      a: `Yes! Most of our awning systems can be motorised using Somfy or Alpha motors. Motorised awnings can be controlled via remote, smartphone app, Google Home, or Alexa. We also offer sun and wind sensors for fully automated operation — your awnings will extend and retract based on weather conditions.`,
    },
    {
      q: `Are awnings effective for reducing energy bills in ${suburb.name}?`,
      a: `Absolutely. External awnings are one of the most effective ways to reduce cooling costs for ${suburb.name} homes. By blocking the sun's rays before they reach your windows, awnings can reduce indoor temperatures by up to 15°C and cut cooling energy costs by up to 60%. They're especially effective on north and west-facing windows.`,
    },
    {
      q: `What awning fabrics are available for ${suburb.name}?`,
      a: `We offer thousands of fabric options including acrylic, mesh, and canvas materials. Choose from solid colours, stripes, patterns, and various transparency levels — from full blockout to 95% UV protection with maintained visibility. All our outdoor fabrics are UV-resistant and weather-resistant for long-lasting performance.`,
    },
    {
      q: `Do you install commercial awnings in ${suburb.name}?`,
      a: `Yes. We specialise in commercial shopfront awnings throughout ${suburb.name} and the wider ${suburb.region} area. Our shopfront awnings can be customised with your logo and branding, and we offer competitive pricing with the option to re-cloth existing awning frames.`,
    },
    {
      q: `How long do awnings last in ${suburb.name}'s climate?`,
      a: `With proper care, our awnings are built to last 10–15 years or more in ${suburb.name}'s climate. We use premium UV-resistant acrylic fabrics and powder-coated aluminium hardware. All awnings come with a 5-year warranty covering both materials and installation.`,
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
          name: "Tip Top Blinds — Awnings Shop Servicing " + suburb.name,
          description: `Awnings shop and showroom servicing ${suburb.name}, ${suburb.region}. Premium folding arm, zipscreen, and shopfront awnings supplied and installed from our Clayton store. Visit our awnings showroom or book a free in-home measure.`,
          url: `${siteUrl}/service-areas/${suburb.slug}/awnings`,
          telephone: "(03) 9544 4999",
          address: { "@type": "PostalAddress", streetAddress: "46-50 Buckland Street", addressLocality: "Clayton", addressRegion: "VIC", postalCode: "3168", addressCountry: "AU" },
          geo: { "@type": "GeoCoordinates", latitude: -37.9254, longitude: 145.1209 },
          areaServed: { "@type": "City", name: suburb.name, postalCode: suburb.postcode },
          priceRange: "$$",
        },
        {
          "@type": "Service",
          name: `Awnings in ${suburb.name}`,
          description: `Professional awning supply and installation in ${suburb.name}, VIC ${suburb.postcode}. Folding arm, zipscreen, window & shopfront awnings. Free measure and quote.`,
          provider: { "@id": `${siteUrl}/#business` },
          areaServed: { "@type": "City", name: suburb.name, postalCode: suburb.postcode, addressRegion: "VIC", addressCountry: "AU" },
          serviceType: "Awnings",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
            { "@type": "ListItem", position: 3, name: suburb.name, item: `${siteUrl}/service-areas/${suburb.slug}` },
            { "@type": "ListItem", position: 4, name: "Awnings", item: `${siteUrl}/service-areas/${suburb.slug}/awnings` },
          ],
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
        },
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "suburb-awnings-jsonld";
    script.textContent = JSON.stringify(jsonLd);
    const existing = document.getElementById("suburb-awnings-jsonld");
    if (existing) existing.remove();
    document.head.appendChild(script);

    document.title = `Awnings Shop ${suburb.name} ${suburb.postcode} | Folding Arm & Zipscreen Awnings | Tiptop Blinds`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", `Looking for an awnings shop near ${suburb.name}? Tiptop Blinds — Melbourne's local awnings store with folding arm, zipscreen & shopfront awnings. Free measure. Call (03) 9544 4999.`);
    }

    return () => { document.getElementById("suburb-awnings-jsonld")?.remove(); };
  }, [suburb, faqs]);

  return (
    <Layout>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 25, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img src={heroAwnings} alt={`Stylish awning installation on a ${suburb.name} home`} className="hidden md:block w-full h-full object-cover object-left" />
          <img src={heroAwningsMobile} alt={`Awning installation in ${suburb.name}`} className="block md:hidden w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.div className="flex items-center justify-center gap-2 text-white/80 mb-6" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
            <MapPin className="w-4 h-4" />
            <span className="text-sm tracking-[0.25em] uppercase">{suburb.name} · {suburb.postcode}</span>
          </motion.div>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Awnings
          </motion.h1>
          <motion.p className="text-white/70 text-lg md:text-xl mt-4 tracking-wide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}>
            {suburb.name}, VIC {suburb.postcode}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BREADCRUMB ── */}
      <SuburbBreadcrumb suburbName={suburb.name} suburbSlug={suburb.slug} productName="Awnings" />

      {/* ── BLOCK 1: ARCHITECTURAL STYLE ── */}
      <AnimatedSection imageUrl={heroAwnings} imagePosition="left" caption={`External Awning • ${suburb.name} Residence`}>
        <span className="label-uppercase block mb-4">Eco-Friendly Shading</span>
        <h2 className="heading-section text-foreground mb-6">
          Awnings for {suburb.name} <em className="italic">Homes</em>
        </h2>
        <p className="text-body mb-6">
          Awnings have evolved to suit a full range of modern, traditional and architectural styles found throughout {suburb.name}. Tiptop awnings are the ultimate eco-friendly addition to your home, designed and manufactured to suit the Melbourne climate in a wide selection of fabrics and transparency levels.
        </p>
        <p className="text-body mb-6">
          The wide array of options available ensure no matter your budget or style, Tiptop has an awning that will externally shade your {suburb.name} windows and prevent the sun's penetrative rays from heating your home. From sleek zipscreen systems to classic folding arm designs, every awning is crafted in our Clayton factory to the highest standards.
        </p>
        <p className="text-body mb-6">
          External awnings are one of the most energy-efficient window treatments available for {suburb.name} homes, blocking heat before it reaches the glass. This can reduce indoor temperatures by up to 15°C and slash your cooling bills by up to 60%.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {["Factory-direct pricing", "UV-resistant fabrics", "Manual or motorised", "5 year warranty"].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
        <Button asChild variant="premium" className="mt-8">
          <Link to="/contact">
            Free Measure & Quote in {suburb.name}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: SUN PROTECTION ── */}
      <DualImageSection image1={sunProtectionAwning} image2={zipscreenAwning} imagePosition="right" caption={`External Awnings • ${suburb.name} UV Protection`}>
        <span className="label-uppercase block mb-4">Sun Protection</span>
        <h2 className="heading-section text-foreground mb-6">
          Sun Protection Without Compromising <em className="italic">the View</em>
        </h2>
        <p className="text-body mb-6">
          External awnings and zip screens provide the highest level of sun protection and shade for {suburb.name} homes, as they protect the glass from the sun's rays before it enters your home. With an array of transparency levels available, you can opt for 95% UV blockout without compromising your visibility.
        </p>
        <p className="text-body mb-6">
          Perfect for west-facing windows in {suburb.name} with garden, pool or neighbourhood views, you can now enjoy your view all year round without compromising the thermal properties of your home. External awnings are available using spring-loaded manual operation or as a fully retractable system.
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
      <AnimatedSection imageUrl={zipscreenAwning} imagePosition="right" caption={`Zipscreen Awning • ${suburb.name} Contemporary Design`}>
        <span className="label-uppercase block mb-4">Architectural Solutions</span>
        <h2 className="heading-section text-foreground mb-6">
          Zipscreen Awnings for <em className="italic">{suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          Zipscreen awnings from Tiptop Blinds offer a stylish and functional solution for {suburb.name} homes, providing an architectural approach to blocking out the harsh Melbourne sun. Designed with a cassette housing and two side channels, these vertical awnings glide effortlessly up and down.
        </p>
        <p className="text-body mb-6">
          Available in contemporary colour options, zipscreen awnings can be customised and powder-coated to match your {suburb.name} home's exterior facade. The transparent mesh fabric allows natural light to filter through without compromising views, maintaining a bright, airy feel.
        </p>
        <p className="text-body mb-6">
          Equipped with the latest smart technology, your zipscreen awnings can be synced with your smart devices to automatically adjust throughout the day, protecting your {suburb.name} home and furniture from UV damage while elevating the look of your property.
        </p>
      </AnimatedSection>

      {/* ── BLOCK 4: WINDOW AWNINGS ── */}
      <DualImageSection image1={windowAwnings} image2={shopfrontAwnings} imagePosition="left" caption={`Window & Shopfront Awnings • ${suburb.name}`}>
        <span className="label-uppercase block mb-4">Window Awnings</span>
        <h2 className="heading-section text-foreground mb-6">
          Window <em className="italic">Awnings</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop Blinds offers a comprehensive range of traditional window awnings for {suburb.name} homes. Our cost-effective auto awnings are manually operated and ideal for ground floor windows, providing excellent sun and heat protection at an affordable price.
        </p>
        <p className="text-body mb-6">
          For first-floor or hard-to-reach windows in {suburb.name}, our fixed-guide awnings can be motorised for ease or operated with a cable. The straight drop awnings offer a unique vertical retraction, providing a simple and sturdy solution for sun protection.
        </p>
        <p className="text-body mb-6">
          Choose from thousands of fabrics, from traditional black & white or textured solid colours to vintage stripes and patterns, and a wide range of powder-coated hardware colours to match your {suburb.name} home's aesthetic perfectly.
        </p>
      </DualImageSection>

      {/* ── BLOCK 5: FOLDING ARM AWNINGS ── */}
      <AnimatedSection imageUrl={foldingArmAwnings} imagePosition="left" caption={`Folding Arm Awning • ${suburb.name} Outdoor Entertaining`}>
        <span className="label-uppercase block mb-4">Folding Arm</span>
        <h2 className="heading-section text-foreground mb-6">
          Folding Arm Awnings in <em className="italic">{suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          Folding arm awnings are the ideal solution for {suburb.name} outdoor spaces such as patios, balconies and terraces that require shade and protection from the elements. Folding arm awnings fully retract when not in use, allowing full view and natural light when not requiring shade.
        </p>
        <p className="text-body mb-6">
          Whether manual or motorised, folding arm awnings extend horizontally using arms that fold back, providing adjustable shade to cover the necessary area. You can operate your folding arm awning using a remote control, smart device or hand crank if manual.
        </p>
        <p className="text-body mb-6">
          At Tiptop Blinds we offer both standard and cassette folding arm awnings with a wide range of UV-resistant and weather-resistant acrylic fabrics to suit your {suburb.name} outdoor aesthetic.
        </p>
        <Button asChild variant="premium" className="mt-8">
          <Link to="/products/awnings/folding-arm-awnings">
            Discover Folding Arm Awnings
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 6: SHOPFRONT AWNINGS ── */}
      <AnimatedSection imageUrl={shopfrontAwnings} imagePosition="right" caption={`Shopfront Awning • ${suburb.name} Commercial`}>
        <span className="label-uppercase block mb-4">Commercial</span>
        <h2 className="heading-section text-foreground mb-6">
          Shopfront Awnings in <em className="italic">{suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          Our high-quality shopfront awnings transform the look of any {suburb.name} commercial space, making the business stand out while providing coverage, sun and rain protection to both customers and goods.
        </p>
        <p className="text-body mb-6">
          Whether you are aiming to create a striking street presence on {suburb.name}'s shopping strips or simply looking for a practical shade solution, Tiptop Blinds' shopfront awnings combine style and functionality. Manufactured onsite in our Clayton factory from premium materials.
        </p>
        <p className="text-body mb-6">
          Choose from a range of designs and fabrics. Fully customisable, we can add your logo for enhanced brand visibility. We also offer the option to re-cloth and upgrade existing shopfront awnings if you're renovating or taking over a {suburb.name} business.
        </p>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection imageUrl={showroomHeroBanner} overlayText className="my-0">
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-primary-foreground/80">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Experience Our Awnings at Our <em className="italic">Showroom</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            {suburb.name} residents — visit our state-of-the-art showroom in Clayton to see our full range of awnings on display. Our expert consultants will guide you through the options and help you find the perfect shading solution for your property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="brass" size="xl" onClick={openCalendly}>
              Book a Showroom Visit
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">Request a Home Consultation</Link>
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
              What Our {suburb.region} Clients <em className="italic">Say</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </AnimatedSection>
      )}

      {/* ── SHOWROOM DISTANCE (LOCAL SEO) ── */}
      <SuburbFAQ suburbName={suburb.name} suburbSlug={suburb.slug} region={suburb.region} productName="Awnings" distanceFromShowroom={seoContent?.distanceFromShowroom} />

      <ShowroomDistanceBlock suburb={suburb} shopLabel="Awnings Shop" productKeyword="awnings" />

      {/* ── NEARBY SUBURBS (INTERNAL LINKING SEO) ── */}
      <NearbySuburbsBlock suburb={suburb} productSlug="awnings" productLabel="Awnings" />

      {/* ── FAQ ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Common Questions</span>
            <h2 className="heading-section text-foreground">
              Awnings in {suburb.name} — <em className="italic">FAQs</em>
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

      {/* ── NEARBY SUBURBS ── */}
      <AnimatedSection>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="label-uppercase block mb-4">Nearby Areas</span>
            <h2 className="heading-section text-foreground">
              Awnings Near <em className="italic">{suburb.name}</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {nearbySuburbs.map((s) => (
              <Link key={s.slug} to={`/service-areas/${s.slug}/awnings`} className="group p-4 rounded-sm border border-border hover:border-accent/50 hover:bg-accent/5 transition-all">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">Awnings {s.name}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{s.postcode}</p>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── RELATED PRODUCTS ── */}
      <AnimatedSection className="bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="label-uppercase block mb-4">More Options</span>
            <h2 className="heading-section text-foreground">
              Other Awning Types for <em className="italic">{suburb.name}</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <Link key={p.slug} to={`/service-areas/${suburb.slug}/${p.slug}`} className="group p-4 rounded-sm border border-border hover:border-accent/50 hover:bg-accent/5 transition-all text-center">
                <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── FINAL CTA ── */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section mb-6">
            Ready to Transform Your {suburb.name} <em className="italic">Outdoor Space?</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Get a free measure and quote for awnings in {suburb.name}. Factory-direct pricing, expert installation, and a 5-year warranty on all awning systems.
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
        </div>
      </section>

      <CalendlyDialog />
    </Layout>
  );
};

export default SuburbAwningsTemplate;
