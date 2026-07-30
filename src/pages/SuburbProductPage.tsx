import { Link, useParams, Navigate } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Phone, Star, Home, Shield, Truck, HelpCircle } from "lucide-react";
import { useEffect, useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getSuburbBySlug, getAllSuburbs } from "@/data/serviceAreas";
import { productCategories } from "@/data/products";
import { getSuburbProductContent } from "@/data/suburbSeoContent";
import { getProductImages } from "@/data/productImageMap";
import { getSuburbTestimonials } from "@/data/testimonials";
import TestimonialCard from "@/components/TestimonialCard";
import BrochureLeadCapture from "@/components/BrochureLeadCapture";
import ShowroomDistanceBlock from "@/components/ShowroomDistanceBlock";
import NearbySuburbsBlock from "@/components/NearbySuburbsBlock";
import SuburbBreadcrumb from "@/components/SuburbBreadcrumb";
import SuburbFAQ from "@/components/SuburbFAQ";
import { useCalendly } from "@/components/CalendlyPopup";
import SuburbRollerBlindsTemplate from "@/components/suburb-templates/SuburbRollerBlindsTemplate";
import SuburbSheerCurtainsTemplate from "@/components/suburb-templates/SuburbSheerCurtainsTemplate";
import SuburbShuttersTemplate from "@/components/suburb-templates/SuburbShuttersTemplate";
import SuburbAwningsTemplate from "@/components/suburb-templates/SuburbAwningsTemplate";

const SHUTTER_SLUGS = ["basswood-shutters", "pvc-shutters", "aluminium-shutters", "bifold-shutters", "sliding-shutters", "specialty-shape-shutters"];
const AWNING_SLUGS = ["folding-arm-awnings", "straight-drop-awnings", "pivot-arm-awnings", "motorised-awnings"];

// Premium animated section component with parallax — identical to main product pages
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {imagePosition === "left" && (
              <motion.div
                className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]"
                style={{ y }}
              >
                <motion.img
                  src={imageUrl}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ scale }}
                />
                {caption && (
                  <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground">{caption}</p>
                  </div>
                )}
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div
                className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]"
                style={{ y }}
              >
                <motion.img
                  src={imageUrl}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ scale }}
                />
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

// Helper to get all sub-products with their category
export const getAllSubProducts = () => {
  return productCategories.flatMap(category =>
    category.subProducts.map(subProduct => ({
      ...subProduct,
      categorySlug: category.slug,
      categoryName: category.name,
    }))
  );
};

const SuburbProductPage = () => {
  const { suburb: suburbSlug, product: productSlug } = useParams();
  const { openCalendly, CalendlyDialog } = useCalendly();

  const suburb = suburbSlug ? getSuburbBySlug(suburbSlug) : undefined;

  // Find the product across all categories
  let subProduct = null;
  let category = null;

  for (const cat of productCategories) {
    const found = cat.subProducts.find(sp => sp.slug === productSlug);
    if (found) {
      subProduct = found;
      category = cat;
      break;
    }
  }

  // Get suburb-specific SEO content
  const seoContent = suburbSlug && productSlug
    ? getSuburbProductContent(suburbSlug, productSlug)
    : null;

  // Get product images
  const images = productSlug ? getProductImages(productSlug) : null;

  // Related products from the same category
  const relatedProducts = suburb && subProduct && category
    ? category.subProducts.filter(sp => sp.slug !== productSlug).slice(0, 3)
    : [];

  // Nearby suburbs
  const allSuburbs = getAllSuburbs();
  const nearbySuburbs = suburb
    ? allSuburbs.filter(s => s.region === suburb.region && s.slug !== suburb.slug).slice(0, 4)
    : [];
  const otherRegionSuburbs = suburb
    ? allSuburbs.filter(s => s.region !== suburb.region).slice(0, 4)
    : [];

  // Testimonials
  const testimonials = useMemo(() => getSuburbTestimonials(), []);

  // Hero parallax
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Build FAQ data for this suburb+product combination
  const faqItems = suburb && subProduct ? [
    {
      question: `Do you install ${subProduct.name.toLowerCase()} in ${suburb.name}?`,
      answer: `Yes, Tip Top Blinds provides professional ${subProduct.name.toLowerCase()} installation throughout ${suburb.name} and the wider ${suburb.region} area. Our showroom in Clayton is ${seoContent?.distanceFromShowroom || 'nearby'}, and we offer free in-home measure and quote services for all ${suburb.name} residents.`,
    },
    {
      question: `How much do ${subProduct.name.toLowerCase()} cost in ${suburb.name}?`,
      answer: `${subProduct.name} prices in ${suburb.name} vary based on window size, fabric choice, and features like motorisation. We offer options to suit every budget, from our factory-direct range to premium designer collections. Contact us on (03) 9544 4999 for a free, no-obligation quote tailored to your home.`,
    },
    {
      question: `What types of ${subProduct.name.toLowerCase()} do you offer in ${suburb.name}?`,
      answer: `We offer a comprehensive range of ${subProduct.name.toLowerCase()} for ${suburb.name} homes, with features including: ${subProduct.features.slice(0, 4).join(', ')}. All products are custom-made to your exact specifications and professionally installed by our experienced team.`,
    },
    {
      question: `Can I visit your showroom to see ${subProduct.name.toLowerCase()} before buying?`,
      answer: `Absolutely! Our Clayton showroom at 46-50 Buckland Street is ${seoContent?.distanceFromShowroom || 'conveniently close to'} ${suburb.name}. Visit us Monday–Friday 9am–5pm or Sunday 9am–1pm to see our full range of ${subProduct.name.toLowerCase()} and get expert advice. You can also book a showroom visit online.`,
    },
    {
      question: `Do you offer motorised ${subProduct.name.toLowerCase()} in ${suburb.name}?`,
      answer: `Yes, most of our ${subProduct.name.toLowerCase()} can be motorised with battery-operated or hardwired motors. Motorised options start from $120 per window and can be integrated with smart home systems including Google Home, Amazon Alexa, and Apple HomeKit. We organise the electrician for hardwired installations.`,
    },
    {
      question: `How long does it take to get ${subProduct.name.toLowerCase()} installed in ${suburb.name}?`,
      answer: `From your initial consultation to completed installation, the typical timeframe is 2-4 weeks. We manufacture all products in our Clayton factory, which means faster turnaround times and better quality control than imported alternatives. Our ${suburb.name} installation team will arrange a convenient time that works for you.`,
    },
  ] : [];

  // JSON-LD Structured Data
  useEffect(() => {
    if (!suburb || !subProduct || !category) return;

    const siteUrl = "https://tiptopblinds.com.au";

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LocalBusiness",
          "@id": `${siteUrl}/#business`,
          "name": `Tip Top Blinds — ${category.name} Shop Servicing ${suburb.name}`,
          "description": `${category.name} shop and showroom servicing ${suburb.name}, ${suburb.region}. ${subProduct.name} supplied and installed from our Clayton store. Visit our ${category.name.toLowerCase()} showroom or book a free in-home measure.`,
          "url": `${siteUrl}/service-areas/${suburb.slug}/${productSlug}`,
          "telephone": "(03) 9544 4999",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "46-50 Buckland Street",
            "addressLocality": "Clayton",
            "addressRegion": "VIC",
            "postalCode": "3168",
            "addressCountry": "AU"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": -37.9254,
            "longitude": 145.1209
          },
          "areaServed": {
            "@type": "City",
            "name": suburb.name,
            "postalCode": suburb.postcode
          },
          "priceRange": "$$",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "17:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Sunday",
              "opens": "09:00",
              "closes": "13:00"
            }
          ]
        },
        {
          "@type": "Service",
          "@id": `${siteUrl}/service-areas/${suburb.slug}/${productSlug}#service`,
          "name": `${subProduct.name} in ${suburb.name}`,
          "description": `Professional ${subProduct.name.toLowerCase()} supply and installation in ${suburb.name}, VIC ${suburb.postcode}. Free measure and quote available.`,
          "provider": { "@id": `${siteUrl}/#business` },
          "areaServed": {
            "@type": "City",
            "name": suburb.name,
            "postalCode": suburb.postcode,
            "addressRegion": "VIC",
            "addressCountry": "AU"
          },
          "serviceType": subProduct.name,
          "category": category.name,
        },
        {
          "@type": "Product",
          "@id": `${siteUrl}/service-areas/${suburb.slug}/${productSlug}#product`,
          "name": `${subProduct.name} - ${suburb.name}`,
          "description": seoContent?.intro || subProduct.description,
          "category": category.name,
          "brand": { "@type": "Brand", "name": "Tip Top Blinds" },
          "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock",
            "areaServed": { "@type": "City", "name": suburb.name },
            "priceSpecification": { "@type": "PriceSpecification", "priceCurrency": "AUD" }
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteUrl}/` },
            { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": `${siteUrl}/service-areas` },
            { "@type": "ListItem", "position": 3, "name": suburb.name, "item": `${siteUrl}/service-areas/${suburb.slug}` },
            { "@type": "ListItem", "position": 4, "name": subProduct.name, "item": `${siteUrl}/service-areas/${suburb.slug}/${productSlug}` }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": faqItems.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
          }))
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'suburb-product-jsonld';
    script.textContent = JSON.stringify(jsonLd);

    const existingScript = document.getElementById('suburb-product-jsonld');
    if (existingScript) existingScript.remove();
    document.head.appendChild(script);

    document.title = `${subProduct.name} Shop ${suburb.name} ${suburb.postcode} | ${category.name} Store Near You | Tip Top Blinds`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content',
        `Looking for a ${category.name.toLowerCase()} shop near ${suburb.name}? Tiptop Blinds — Melbourne's local ${subProduct.name.toLowerCase()} store. Free measure, expert install. Call (03) 9544 4999.`
      );
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${siteUrl}/service-areas/${suburb.slug}/${productSlug}`);

    return () => {
      const scriptToRemove = document.getElementById('suburb-product-jsonld');
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [suburb, subProduct, category, productSlug, seoContent, faqItems]);

  if (!suburb || !subProduct || !category || !images) {
    return <Navigate to="/service-areas" replace />;
  }

  // Use dedicated templates for specific products
  if (productSlug === "roller-blinds") {
    return <SuburbRollerBlindsTemplate suburb={suburb} />;
  }

  if (productSlug === "sheer-curtains") {
    return <SuburbSheerCurtainsTemplate suburb={suburb} />;
  }

  if (productSlug && SHUTTER_SLUGS.includes(productSlug)) {
    return <SuburbShuttersTemplate suburb={suburb} />;
  }

  if (productSlug && AWNING_SLUGS.includes(productSlug)) {
    return <SuburbAwningsTemplate suburb={suburb} />;
  }

  return (
    <Layout>
      {/* ── HERO — Full-screen parallax like main product pages ── */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          {images.heroMobile ? (
            <>
              <img
                src={images.hero}
                alt={`Premium ${subProduct.name.toLowerCase()} in a ${suburb.name} home`}
                className="hidden md:block w-full h-full object-cover object-center"
              />
              <img
                src={images.heroMobile}
                alt={`${subProduct.name} installation in ${suburb.name}`}
                className="block md:hidden w-full h-full object-contain object-center"
              />
            </>
          ) : (
            <img
              src={images.hero}
              alt={`Premium ${subProduct.name.toLowerCase()} in a ${suburb.name} home`}
              className="w-full h-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-black/30" />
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
            className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.15em] uppercase"
            initial={{ opacity: 0, letterSpacing: "0.3em" }}
            animate={{ opacity: 1, letterSpacing: "0.15em" }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {subProduct.name}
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
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">
                Book Free Measure
              </Link>
            </Button>
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <a href="tel:0395444999">
                (03) 9544 4999
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BREADCRUMB ── */}
      <SuburbBreadcrumb suburbName={suburb.name} suburbSlug={suburb.slug} productName={subProduct.name} />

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

      {/* ── BLOCK 1: Product Introduction ── */}
      <AnimatedSection
        imageUrl={images.section1}
        imagePosition="right"
        caption={`${images.caption1} · ${suburb.name}`}
      >
        <span className="label-uppercase block mb-4">{category.name} · {suburb.name}</span>
        <h2 className="heading-section text-foreground mb-6">
          Premium {subProduct.name} for <em className="italic">{suburb.name} Homes</em>
        </h2>
        <p className="text-body mb-6">
          {seoContent
            ? seoContent.intro
            : `Looking for premium ${subProduct.name.toLowerCase()} in ${suburb.name}? We provide expert consultation, professional installation, and quality craftsmanship for homeowners throughout ${suburb.region}. Get a free measure and quote today.`
          }
        </p>
        <p className="text-body mb-6">
          {subProduct.description}
        </p>
        {seoContent && (
          <p className="text-body mb-8">
            {seoContent.localBenefit}
          </p>
        )}
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: Key Features ── */}
      <AnimatedSection
        imageUrl={images.section2}
        imagePosition="left"
        className="bg-secondary"
        caption={`${images.caption2} · ${suburb.name}`}
      >
        <span className="label-uppercase block mb-4">Key Features</span>
        <h2 className="heading-section text-foreground mb-6">
          Why {suburb.name} Homeowners Choose <em className="italic">{subProduct.name}</em>
        </h2>
        {seoContent && (
          <p className="text-body mb-6">
            {seoContent.whyPopular}
          </p>
        )}
        <div className="bg-background border border-border rounded-sm p-6 mb-8">
          <h3 className="font-semibold text-foreground mb-4 text-sm label-uppercase">{subProduct.name} Features</h3>
          <ul className="space-y-2">
            {subProduct.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="w-4 h-4 text-foreground flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground/80">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <Button asChild variant="premiumOutline">
          <Link to="/contact">
            Get a Free Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 3: Showroom CTA with parallax overlay ── */}
      <AnimatedSection imageUrl={images.showroom} overlayText={true}>
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            See Our {subProduct.name} Display at the Clayton Showroom
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-6">
            Our Clayton showroom is {seoContent?.distanceFromShowroom || 'conveniently close to'} {suburb.name}. Experience our full range of {subProduct.name.toLowerCase()} firsthand — feel the fabrics, see the colours, and get expert advice from our consultants.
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
            <BrochureLeadCapture suburb={suburb.name} sourcePage={`suburb-product-${suburb.slug}-${productSlug}`} />
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 4: Ideal Spaces ── */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-uppercase block mb-4">Perfect For</span>
            <h2 className="heading-section text-foreground mb-4">
              Ideal Spaces for {subProduct.name} in {suburb.name}
            </h2>
            <p className="text-body max-w-2xl mx-auto">
              Our {subProduct.name.toLowerCase()} are perfect for various spaces in your {suburb.name} home.
              {seoContent ? ` Many ${suburb.name} homes feature ${seoContent.localContext.split('.')[0].toLowerCase()}.` : ''}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {subProduct.idealFor.map((ideal, index) => (
              <motion.div
                key={index}
                className="bg-background p-6 rounded-sm text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Check className="w-6 h-6 text-accent mx-auto mb-3" />
                <span className="font-serif text-foreground">{ideal}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOCK 5: Why Choose Us — with stats ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">Why Choose Us</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Why {suburb.name} Residents Choose <em className="italic">Tip Top Blinds</em>
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: Home,
                    title: "Free Home Consultation",
                    description: `Our experts visit your ${suburb.name} home to measure, advise, and provide a no-obligation quote for ${subProduct.name.toLowerCase()}.`,
                  },
                  {
                    icon: Truck,
                    title: "Professional Local Installation",
                    description: `Our experienced installation team services ${suburb.name} and the wider ${suburb.region} area. We handle everything from delivery to final fitting.`,
                  },
                  {
                    icon: Shield,
                    title: "Quality Guaranteed",
                    description: `Every ${subProduct.name.toLowerCase()} installation in ${suburb.name} comes with comprehensive warranties and our commitment to premium quality.`,
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <item.icon className="w-8 h-8 text-accent flex-shrink-0" />
                    <div>
                      <h3 className="font-serif text-lg font-medium text-primary-foreground mb-1">{item.title}</h3>
                      <p className="text-primary-foreground/70 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src={images.section3 || images.section1}
                alt={`${subProduct.name} installation in ${suburb.name}`}
                className="w-full rounded-sm object-cover aspect-[4/3]"
                loading="lazy"
              />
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

      {/* ── TESTIMONIALS ── */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-uppercase block mb-4">Customer Reviews</span>
            <h2 className="heading-section text-foreground mb-4">
              Trusted by {suburb.name} Homeowners
            </h2>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <p className="text-muted-foreground">Based on 500+ verified reviews</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* ── SHOWROOM DISTANCE (LOCAL SEO) ── */}
      <SuburbFAQ suburbName={suburb.name} suburbSlug={suburb.slug} region={suburb.region} productName={subProduct.name} distanceFromShowroom={seoContent?.distanceFromShowroom} />

      <ShowroomDistanceBlock suburb={suburb} shopLabel={`${category.name} Shop`} productKeyword={category.name.toLowerCase()} />

      {/* ── NEARBY SUBURBS (INTERNAL LINKING SEO) ── */}
      <NearbySuburbsBlock suburb={suburb} productSlug={subProduct?.slug || category.slug} productLabel={subProduct?.name || category.name} />

      {/* ── FAQ ACCORDION ── */}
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
              {subProduct.name} in {suburb.name} — <em className="font-serif">FAQ</em>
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
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="label-uppercase block mb-4">More Options</span>
              <h2 className="heading-section text-foreground mb-4">
                Other {category.name} in {suburb.name}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((related) => {
                const relatedImages = getProductImages(related.slug);
                return (
                  <Link
                    key={related.slug}
                    to={`/service-areas/${suburb.slug}/${related.slug}`}
                    className="group bg-background rounded-sm overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={relatedImages.section1}
                        alt={`${related.name} in ${suburb.name}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-lg font-medium text-foreground mb-2 group-hover:text-accent transition-colors">
                        {related.name} in {suburb.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {related.description}
                      </p>
                      <span className="text-accent text-sm flex items-center">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </span>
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
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="label-uppercase block mb-4">Nearby Areas</span>
              <h2 className="heading-section text-foreground mb-4">
                {subProduct.name} Also Available In
              </h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4">
              {[...nearbySuburbs, ...otherRegionSuburbs].map((nearbySuburb) => (
                <Link
                  key={nearbySuburb.slug}
                  to={`/service-areas/${nearbySuburb.slug}/${productSlug}`}
                  className="bg-secondary px-6 py-3 rounded-sm hover:bg-accent hover:text-accent-foreground transition-colors text-sm"
                >
                  {subProduct.name} in {nearbySuburb.name}
                </Link>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button asChild variant="premiumOutline" size="sm">
                <Link to="/service-areas">
                  View All Service Areas
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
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
              Book Your Free {subProduct.name} Consultation in {suburb.name}
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Our experts will visit your {suburb.name} home, measure every window, and guide you through our full range of {subProduct.name.toLowerCase()} — at no cost.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="brass" size="xl">
                <Link to="/contact">
                  Book Free Measure & Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <a href="tel:0395444999">
                  <Phone className="w-4 h-4 mr-2" />
                  (03) 9544 4999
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

export default SuburbProductPage;
