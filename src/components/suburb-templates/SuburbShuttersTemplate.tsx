import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Phone, Star, Home, Shield, Truck, Droplets, Sun, Paintbrush, HelpCircle } from "lucide-react";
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

// Images — same as ShuttersPage
import heroBanner from "@/assets/shutters/hero-banner.jpg";
import bathroom1 from "@/assets/shutters/bathroom-1.jpg";
import bathroom2 from "@/assets/shutters/bathroom-2.jpg";
import colourOptions1 from "@/assets/shutters/colour-options-1.jpg";
import colourOptions2 from "@/assets/shutters/colour-options-2.jpg";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";

// Animated section — identical to ShuttersPage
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
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Plantation Shutters • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Plantation Shutters • Melbourne Project"}</p>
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

// Dual image section — identical to ShuttersPage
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

const SuburbShuttersTemplate = ({ suburb }: { suburb: SuburbData }) => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = useMemo(() => getSuburbTestimonials(), []);
  const seoContent = getSuburbProductContent(suburb.slug, "plantation-shutters") || getSuburbProductContent(suburb.slug, "basswood-shutters");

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

  // Related shutter products
  const shutterCategory = productCategories.find(c => c.slug === "shutters");
  const relatedProducts = shutterCategory?.subProducts.slice(0, 4) || [];

  const faqs = [
    {
      q: `Do you install plantation shutters in ${suburb.name}?`,
      a: `Yes, Tiptop Blinds provides professional plantation shutter installation throughout ${suburb.name} and the wider ${suburb.region} area. Our Clayton showroom is conveniently located nearby, and we offer free in-home measure and quote services for all ${suburb.name} residents.`,
    },
    {
      q: `What shutter materials are available for ${suburb.name} homes?`,
      a: `We offer premium PVC and basswood plantation shutters for ${suburb.name} homes. PVC shutters are ideal for wet areas like bathrooms and kitchens, while basswood offers a natural timber finish perfect for living areas and bedrooms. Both materials are available in any custom colour.`,
    },
    {
      q: `Are shutters suitable for bathrooms in ${suburb.name}?`,
      a: `Absolutely. Our PVC shutters are specifically designed to withstand humid and wet conditions, making them perfect for ${suburb.name} bathrooms, kitchens, and laundries. They won't warp, crack, or discolour and are easily cleaned with a damp cloth.`,
    },
    {
      q: `How much do plantation shutters cost in ${suburb.name}?`,
      a: `Plantation shutter prices in ${suburb.name} vary based on window size, material choice, and features like motorisation. We offer options to suit every budget with factory-direct pricing. Contact us on (03) 9544 4999 for a free, no-obligation quote tailored to your ${suburb.name} home.`,
    },
    {
      q: `Can I get custom coloured shutters in ${suburb.name}?`,
      a: `Yes! Our shutters are available in any colour to match or contrast your ${suburb.name} home design. From classic white to contemporary dove grey, monument, or any custom colour — we can match your exact vision. Visit our Clayton showroom to see the full range.`,
    },
    {
      q: `Do you offer motorised shutters in ${suburb.name}?`,
      a: `Yes, we offer motorised plantation shutters with Somfy or Alpha motors for ${suburb.name} homes. Control your shutters via smartphone, Alexa, or Google Home, with options for light sensors and timers for the ultimate in home automation.`,
    },
    {
      q: `How long does shutter installation take in ${suburb.name}?`,
      a: `Most residential shutter installations in ${suburb.name} are completed in a single day. Our expert installers ensure a perfect fit every time, whether mounting inside the window reveal or in a plaster pelmet. Typical turnaround from consultation to installation is 2-4 weeks.`,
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
          name: "Tip Top Blinds — Plantation Shutters Shop Servicing " + suburb.name,
          description: `Plantation shutters shop and showroom servicing ${suburb.name}, ${suburb.region}. Custom basswood, PVC & aluminium shutters supplied and installed from our Clayton store. Visit our shutters showroom or book a free in-home measure.`,
          url: `${siteUrl}/service-areas/${suburb.slug}/shutters`,
          telephone: "(03) 9544 4999",
          address: { "@type": "PostalAddress", streetAddress: "46-50 Buckland Street", addressLocality: "Clayton", addressRegion: "VIC", postalCode: "3168", addressCountry: "AU" },
          geo: { "@type": "GeoCoordinates", latitude: -37.9254, longitude: 145.1209 },
          areaServed: { "@type": "City", name: suburb.name, postalCode: suburb.postcode },
          priceRange: "$$",
        },
        {
          "@type": "Service",
          name: `Plantation Shutters in ${suburb.name}`,
          description: `Professional plantation shutter supply and installation in ${suburb.name}, VIC ${suburb.postcode}. Free measure and quote available.`,
          provider: { "@id": `${siteUrl}/#business` },
          areaServed: { "@type": "City", name: suburb.name, postalCode: suburb.postcode, addressRegion: "VIC", addressCountry: "AU" },
          serviceType: "Plantation Shutters",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
            { "@type": "ListItem", position: 3, name: suburb.name, item: `${siteUrl}/service-areas/${suburb.slug}` },
            { "@type": "ListItem", position: 4, name: "Shutters", item: `${siteUrl}/service-areas/${suburb.slug}/shutters` },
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
    script.id = "suburb-shutters-jsonld";
    script.textContent = JSON.stringify(jsonLd);
    const existing = document.getElementById("suburb-shutters-jsonld");
    if (existing) existing.remove();
    document.head.appendChild(script);

    document.title = `Plantation Shutters Shop ${suburb.name} ${suburb.postcode} | Custom Shutters Store | Tiptop Blinds`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", `Looking for a plantation shutters shop near ${suburb.name}? Tiptop Blinds — Melbourne's local shutters store with PVC, basswood & custom colours. Free measure. Call (03) 9544 4999.`);
    }

    return () => { document.getElementById("suburb-shutters-jsonld")?.remove(); };
  }, [suburb, faqs]);

  return (
    <Layout>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img src={heroBanner} alt={`Premium plantation shutters in a ${suburb.name} home`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.div className="flex items-center justify-center gap-2 text-white/80 mb-6" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
            <MapPin className="w-4 h-4" />
            <span className="text-sm tracking-[0.25em] uppercase">{suburb.name} · {suburb.postcode}</span>
          </motion.div>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Plantation Shutters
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
      <SuburbBreadcrumb suburbName={suburb.name} suburbSlug={suburb.slug} productName="Plantation Shutters" />

      {/* ── BLOCK 1: LIGHT & PRIVACY ── */}
      <AnimatedSection imageUrl={heroBanner} imagePosition="left" caption={`Plantation Shutters • ${suburb.name} Residence`}>
        <span className="label-uppercase block mb-4">Light & Privacy</span>
        <h2 className="heading-section text-foreground mb-6">
          Plantation Shutters for {suburb.name} <em className="italic">Homes</em>
        </h2>
        <p className="text-body mb-6">
          Shutters offer a sophisticated way for light to flow into your {suburb.name} home without compromising privacy. Most often used in crisp, modern white tones, shutters elevate your interior design while adding an architectural feature when viewed from outside.
        </p>
        <p className="text-body mb-6">
          {suburb.name} homes showcase a beautiful range of architectural styles, and shutters complement them all — from Hampton style to period, modern coastal, and contemporary designs. They provide precise control over light and airflow, allowing you to angle the louvres to your exact preference.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {["Precise light control", "Enhanced privacy", "Architectural appeal", "Increased property value"].map((item) => (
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

      {/* ── BLOCK 2: BATHROOM & KITCHEN ── */}
      <DualImageSection image1={bathroom1} image2={bathroom2} imagePosition="right" caption={`Shutters • ${suburb.name} Bathroom & Kitchen Solutions`}>
        <span className="label-uppercase block mb-4">Wet Area Specialist</span>
        <h2 className="heading-section text-foreground mb-6">
          The Perfect Bathroom & <em className="italic">Kitchen Solution</em>
        </h2>
        <p className="text-body mb-6">
          For {suburb.name} homeowners, shutters are frequently chosen as the optimum window covering behind freestanding baths, in kitchens, laundries and wet areas. They are designed to withstand humid and wet conditions and are easily cleaned with a damp cloth.
        </p>
        <p className="text-body mb-6">
          With the Tiptop 5-year warranty, they are the perfect solution for these highly used areas. Unlike fabric-based blinds or curtains, shutters won't absorb moisture or develop mould — they maintain their pristine appearance year after year in {suburb.name}'s climate.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Moisture Resistant</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">5 Year Warranty</span>
          </div>
        </div>
      </DualImageSection>

      {/* ── BLOCK 3: COLOUR OPTIONS ── */}
      <DualImageSection image1={colourOptions1} image2={colourOptions2} imagePosition="left" caption={`Shutters • ${suburb.name} Custom Colour Options`}>
        <span className="label-uppercase block mb-4">Custom Finishes</span>
        <h2 className="heading-section text-foreground mb-6">
          Available in Any Colour to Suit <em className="italic">Your {suburb.name} Home</em>
        </h2>
        <p className="text-body mb-6">
          At Tiptop Blinds, our shutters are available in any colour to match or contrast your {suburb.name} home design. For a contemporary finish, consider dove grey or monument shutters, or add architectural interest with a contrasting tone.
        </p>
        <p className="text-body mb-6">
          {suburb.name} features a wonderful mix of heritage and modern homes. Shutters are the ideal modern solution for bay windows in a period home, complementing your home's existing design with an updated, functional touch. Choose smaller shutter slats for a traditional look, or wider slats for a contemporary feel.
        </p>
        <p className="text-body mb-6">
          We often pair architectural shutters with soft sheer curtains for the perfect design balance — a popular combination among {suburb.name} homeowners looking for both style and function.
        </p>
      </DualImageSection>

      {/* ── BLOCK 4: PERFECT FIT & INSTALLATION ── */}
      <AnimatedSection imageUrl={colourOptions2} imagePosition="right" caption={`Shutters • ${suburb.name} Expert Installation`}>
        <span className="label-uppercase block mb-4">Expert Service</span>
        <h2 className="heading-section text-foreground mb-6">
          Expert Installation in <em className="italic">{suburb.name}</em>
        </h2>
        <p className="text-body mb-6">
          Our team of experts will measure and install your shutters in {suburb.name} to ensure the perfect fit every time. Whether you want to fit inside your window reveal or mount in a plaster pelmet to conceal a header, our technicians provide expert advice and an exact measure and fit.
        </p>
        <p className="text-body mb-6">
          Our dedication to customer satisfaction is sealed by our Impeccable Fit Guarantee. Every shutter is custom-made to your exact specifications in our Melbourne factory, ensuring precision and quality for every {suburb.name} project.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">
            Get a Free Quote for {suburb.name}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 5: MOTORISATION ── */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <span className="label-uppercase block mb-4">Smart Home</span>
          <h2 className="heading-section text-foreground mb-6">
            Motorised Shutters for <em className="italic">{suburb.name}</em>
          </h2>
          <p className="text-body mb-6">
            Tiptop offers the latest Somfy or Alpha motors for the ultimate in affordable home automation for {suburb.name} homes. Light sensors and timers enable full control of the opening and closing of your shutters to enhance your busy lifestyle.
          </p>
          <p className="text-body mb-8">
            Control your window furnishings through Alexa or Google Home from your smartphone or our range of easy-to-use remotes. At Tiptop, we make operating your shutters from any location simple and affordable.
          </p>
          <Button asChild variant="premium">
            <Link to="/products/motorisation">
              Explore Motorised Solutions
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* ── WHY CHOOSE TIPTOP ── */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Why Tiptop</span>
            <h2 className="heading-section text-foreground">
              {suburb.name}'s Trusted <em className="italic">Shutter Specialists</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Paintbrush, title: "Custom Colours & Finishes", desc: `Any colour to match your ${suburb.name} interior — from classic white to bold architectural tones.` },
              { icon: Droplets, title: "Wet Area Approved", desc: "PVC shutters designed for bathrooms, kitchens, and laundries — moisture and humidity resistant." },
              { icon: Sun, title: "Precise Light Control", desc: "Adjustable louvres give you total control over light, privacy, and airflow throughout the day." },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection imageUrl={showroomHeroBanner} overlayText>
        <div className="max-w-2xl">
          <h2 className="heading-section text-primary-foreground mb-6">
            Visit Our <em className="italic">Showroom</em>
          </h2>
          <p className="text-lg text-primary-foreground/85 mb-8">
            {suburb.name} residents — experience our complete range of plantation shutters at our Clayton showroom. Our expert consultants will help you explore colours, materials, and slat sizes to find the perfect match for your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="brass" size="xl" onClick={openCalendly}>
              Book a Showroom Visit
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">Request In-Home Consultation</Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── TESTIMONIALS ── */}
      {testimonials.length > 0 && (
        <AnimatedSection>
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Client Stories</span>
            <h2 className="heading-section text-foreground">
              What Our {suburb.region} Clients <em className="italic">Say</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </AnimatedSection>
      )}

      {/* ── SHOWROOM DISTANCE (LOCAL SEO) ── */}
      <SuburbFAQ suburbName={suburb.name} suburbSlug={suburb.slug} region={suburb.region} productName="Plantation Shutters" distanceFromShowroom={seoContent?.distanceFromShowroom} />

      <ShowroomDistanceBlock suburb={suburb} shopLabel="Plantation Shutters Shop" productKeyword="plantation shutters" />

      {/* ── NEARBY SUBURBS (INTERNAL LINKING SEO) ── */}
      <NearbySuburbsBlock suburb={suburb} productSlug="shutters" productLabel="Plantation Shutters" />

      {/* ── FAQ ── */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Common Questions</span>
            <h2 className="heading-section text-foreground">
              Shutters in {suburb.name} — <em className="italic">FAQs</em>
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-background border border-border rounded-sm px-6">
                <AccordionTrigger className="text-left text-foreground hover:no-underline">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    {faq.q}
                  </div>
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
              Shutters Near <em className="italic">{suburb.name}</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {nearbySuburbs.map((s) => (
              <Link key={s.slug} to={`/service-areas/${s.slug}/shutters`} className="group p-4 rounded-sm border border-border hover:border-accent/50 hover:bg-accent/5 transition-all">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">Shutters {s.name}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{s.postcode}</p>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ── RELATED PRODUCTS ── */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="label-uppercase block mb-4">More Options</span>
            <h2 className="heading-section text-foreground">
              Other Shutter Styles for <em className="italic">{suburb.name}</em>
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
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="heading-section text-foreground mb-6">
            Ready to Transform Your {suburb.name} Home with <em className="italic">Shutters?</em>
          </h2>
          <p className="text-body mb-8">
            Book a complimentary in-home consultation in {suburb.name} or visit our Clayton showroom to explore our full range of plantation shutters. Our experts will guide you through colour, material, and style options.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl">
              <Link to="/showroom">
                <MapPin className="w-5 h-5 mr-2" />
                Visit Our Showroom
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      <CalendlyDialog />
    </Layout>
  );
};

export default SuburbShuttersTemplate;
