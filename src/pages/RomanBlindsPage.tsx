import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Star, Truck } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";

// Roman blinds images from live site
import romanWilliamstown1 from "@/assets/roman-blinds/roman-blinds-williamstown-1.jpg";
import romanWellington from "@/assets/roman-blinds/roman-blinds-wellington.jpg";
import romanWilliamstown2 from "@/assets/roman-blinds/roman-blinds-williamstown-2.jpg";
import choosingFabric from "@/assets/roman-blinds/choosing-fabric.jpg";
// Keep some sheer curtain images for secondary/supplementary sections
import heroBanner from "@/assets/roman-blinds/hero-roman-blinds.jpg";
import doubleCurtains1 from "@/assets/sheer-curtains/double-curtains-1.jpg";
import recessedPelmet1 from "@/assets/sheer-curtains/recessed-pelmet-1.jpg";
import bayWindow1 from "@/assets/sheer-curtains/bay-window-1.jpg";
import commercialSheers from "@/assets/sheer-curtains/commercial-sheers.jpg";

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
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Roman Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Roman Blinds • Melbourne Project"}</p>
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

const romanBlindsJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Blinds", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Roman Blinds", "item": "https://tiptopblinds.com.au/products/blinds/roman-blinds" }] }, { "@type": "Product", "name": "Roman Blinds Melbourne", "description": "Elegant Roman blinds in premium fabrics. Soft fold and flat fold styles, custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tip Top Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "250", "highPrice": "1000" }, "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" } }] };

const RomanBlindsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(romanBlindsJsonLd); s.id = "roman-jsonld"; document.head.appendChild(s);
    return () => { document.getElementById("roman-jsonld")?.remove(); };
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
      {/* SEO */}
      <title>Roman Blinds Melbourne | Soft & Classic Roman Blinds | Tiptop Blinds</title>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-end pb-20 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          <img
            src={heroBanner}
            alt="Roman blinds in a contemporary Melbourne home"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
        </motion.div>

        <motion.div
          className="container relative z-10 mx-auto px-6 lg:px-8"
          style={{ opacity: heroOpacity }}
        >
          <div className="max-w-3xl">
            <motion.h1
              className="heading-display text-primary-foreground mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Roman <em className="italic">Blinds</em>
            </motion.h1>

            <motion.p
              className="text-xl text-primary-foreground/85 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              Add a contemporary feel with soft, luxurious Roman blinds — crafted from premium fabrics and custom made in our Melbourne factory for the perfect fit.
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
                <Link to="/showroom">
                  <MapPin className="w-5 h-5 mr-2" />
                  Visit Our Showroom
                </Link>
              </Button>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-6 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1 }}
            >
              <TrustBadge icon={Truck} text="Free Installation" />
              <TrustBadge icon={Clock} text="70+ Years Experience" />
              <TrustBadge icon={Shield} text="5 Year Warranty" />
              <TrustBadge icon={Award} text="Australian Made" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── BLOCK 1: ADD A CONTEMPORARY FEEL ── */}
      <AnimatedSection
        imageUrl={romanWilliamstown1}
        imagePosition="right"
        caption="Roman Blinds • Williamstown Residence"
      >
        <span className="label-uppercase block mb-4">Timeless Elegance</span>
        <h2 className="heading-section text-foreground mb-6">
          Add a Contemporary Feel with <em className="italic">Roman Blinds</em>
        </h2>
        <p className="text-body mb-6">
          Soft Roman blinds are an informal variation of the classic Roman blind. Crafted from sheer fabric, these blinds offer versatility with options for lining or remaining unlined. The lightweight fabric, popular in neutral earthy tones, can feature textures and subtle patterns like pinstripes. Unlike traditional Romans, soft Roman blinds pull up casually without battens, creating a relaxed appearance.
        </p>
        <p className="text-body mb-6">
          Ideal for picture windows, they frame the view gracefully and complement windows above bench seats. Their seamless coordination with sheer curtains in the same room adds a touch of elegance and completes the overall aesthetic — making Roman blinds one of Melbourne's most versatile and sophisticated window furnishing choices.
        </p>
        <SpecBox
          title="Roman Blind Features"
          items={[
            "Soft or structured fold styles available",
            "Lined or unlined fabric options",
            "Custom made in our Melbourne factory",
            "Ideal for picture windows and bench seats",
            "Coordinates beautifully with sheer curtains",
            "Motorisation available with Somfy or Alpha motors",
          ]}
        />
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure & Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: CHOOSING THE PERFECT FABRIC ── */}
      <DualImageSection
        image1={choosingFabric}
        image2={doubleCurtains1}
        imagePosition="left"
        caption="Roman Blinds • Fabric Selection"
        className="bg-secondary"
      >
        <span className="label-uppercase block mb-4">Fabric Selection</span>
        <h2 className="heading-section text-foreground mb-6">
          Choosing the Perfect Fabric for <em className="italic">Your Space</em>
        </h2>
        <p className="text-body mb-6">
          Choose a light-weight or medium-weight fabric like cottons or linen for crisp, sharp folds in the drapes. Use a heavier fabric like velvet or wool to create pleats and neat folds. The fabric weight directly influences the character of your Roman blind — lighter fabrics create an airy, relaxed feel while heavier materials deliver a more structured, formal appearance.
        </p>
        <p className="text-body mb-6">
          Choose a fold style that suits the style of your home — classic or European for contemporary homes, flat style for ultra-modern interiors, or hobbled style for traditional homes. Tiptop's premium range of Roman blind options create the perfect complement for your interior style, with hundreds of fabrics sourced from local and international suppliers.
        </p>
        <Button asChild variant="premiumOutline">
          <Link to="/showroom">
            Explore Our Fabric Range
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </DualImageSection>

      {/* ── BLOCK 3: ADD INSTANT WOW-FACTOR ── */}
      <AnimatedSection
        imageUrl={romanWilliamstown2}
        imagePosition="right"
        caption="Roman Blinds • Living Room"
      >
        <span className="label-uppercase block mb-4">Instant Impact</span>
        <h2 className="heading-section text-foreground mb-6">
          Add Instant Wow-Factor to <em className="italic">Any Room</em>
        </h2>
        <p className="text-body mb-6">
          Roman blinds create a sense of luxury in rooms where privacy and insulation are a priority. Roman blinds extend the visual height of each window as they fold upwards, obscuring the wall above. If minimal wall space exists above each window, Roman blinds fold into themselves, creating instant wow-factor in the room.
        </p>
        <p className="text-body mb-6">
          The structured yet soft silhouette of a Roman blind adds depth and texture to any space, transforming even the simplest window into a design feature. Whether installed in bedrooms, living areas, or home offices, Roman blinds deliver a polished, curated look that elevates the entire room.
        </p>
        <p className="text-body mb-8">
          Unlike flat roller blinds, Roman blinds maintain their visual interest even when fully lowered — the horizontal folds create subtle shadow lines that add dimension and character to your windows throughout the day.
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
        image1={recessedPelmet1}
        image2={bayWindow1}
        imagePosition="right"
        caption="Roman Blinds • Expert Installation"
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
            "Somfy or Alpha motors available",
            "Control via Alexa, Google Home or remote",
            "Light sensors and timers for automation",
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
                Tiptop offers the latest Somfy or Alpha motors for the ultimate in affordable home automation. Light sensors and timers enable full control of the opening and closing of your Roman blinds to enhance your busy lifestyle.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Control your window furnishings through Alexa or Google Home from your smartphone or our range of easy-to-use remotes. At Tiptop, we make opening and closing your blinds from any location simple and affordable.
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8">
                Motorised Roman blinds are especially popular in hard-to-reach windows, skylights, and high ceilings where manual operation is impractical. Battery-operated motors require no electrician, no hardwiring, and no drilling.
              </p>
              <Button asChild variant="brass" size="lg">
                <Link to="/contact">
                  Learn About Motorisation
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="relative overflow-hidden rounded-sm aspect-[3/4]">
              <img src={romanWellington} alt="Motorised Roman blinds" className="w-full h-full object-cover" />
              <div className="flex items-center justify-center gap-8 absolute bottom-0 left-0 right-0 bg-primary/80 backdrop-blur-sm p-6 text-primary-foreground/80">
                <div className="text-center">
                  <p className="text-3xl font-serif font-medium text-accent">1,500+</p>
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
        imageUrl={commercialSheers}
        imagePosition="left"
        caption="Fabric Library • Clayton Showroom"
      >
        <span className="label-uppercase block mb-4">Endless Choices</span>
        <h2 className="heading-section text-foreground mb-6">
          Extensive Fabrics & <em className="italic">Finishes</em>
        </h2>
        <p className="text-body mb-6">
          You will be spoilt for choice with our large and luxurious selection of fabrics, tones, textures, hardware and finishes available to suit your needs. Choose from our wide selection of blockout, light filtering, sheer or sunscreen fabrics for your Roman blind.
        </p>
        <p className="text-body mb-6">
          Our extensive range of fabrics and finishes are sourced from local and international suppliers, allowing you to customise your project. Our expert team is passionate about helping you select the right fabric to fit and function perfectly in your home.
        </p>
        <p className="text-body mb-8">
          Visit our Clayton showroom to explore the full fabric library in person — feel the textures, see the colours in natural light, and compare transparency levels side by side. Our consultants will guide you through the selection process to ensure your Roman blinds perfectly complement your interior design.
        </p>
        <Button asChild variant="premium">
          <Link to="/showroom">
            Visit Our Showroom
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection imageUrl={heroBanner} overlayText={true}>
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            See Our Roman Blind Display at the Clayton Showroom
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Visit our Inspiration Showroom for an immersive design experience, where you can explore the latest trends, customisable options and allow our expert consultants to bring your vision to life. See our Roman blind collection up close and experience the quality of our premium fabrics firsthand.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="brass" size="lg" onClick={openCalendly}>
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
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
                <AccordionTrigger className="text-left text-base">What are Roman blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Roman blinds are a window covering made from fabric that folds into horizontal pleats when raised. They combine the softness of curtains with the practicality of blinds, creating an elegant, structured look. They're available in soft (without battens) or structured (with battens) styles to suit different aesthetics.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-left text-base">What fabric should I choose for Roman blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Light-weight or medium-weight fabrics like cotton or linen create crisp, sharp folds. Heavier fabrics like velvet or wool produce fuller pleats and a more structured appearance. For blockout, choose a lined option. For light filtering, sheer or semi-sheer fabrics work beautifully. Our consultants can help you select the perfect fabric for your room.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-left text-base">Can Roman blinds be motorised?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — Roman blinds can be motorised using Somfy or Alpha motors. This is especially useful for hard-to-reach windows, skylights, or large blinds. Battery-operated motors require no electrician and can be controlled via remote, smartphone, or smart home systems like Alexa and Google Home.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-left text-base">What fold styles are available?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We offer several fold styles: Classic (structured with battens for crisp folds), European (contemporary cascading folds), Flat (ultra-modern with a smooth appearance when lowered), Hobbled (traditional looped folds), and Soft (relaxed, batten-free for a casual look). Each style suits different interior aesthetics.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger className="text-left text-base">Are Roman blinds suitable for all rooms?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Roman blinds work beautifully in bedrooms, living rooms, dining rooms, and home offices. For bathrooms and kitchens, we recommend moisture-resistant fabrics. They're particularly effective for picture windows and windows above bench seats where curtains may not be practical. They also coordinate beautifully with sheer curtains in the same room.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger className="text-left text-base">Do you manufacture Roman blinds in Melbourne?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes — all our Roman blinds are custom made in our Clayton factory, which has been producing high-quality window furnishings for over 70 years. Manufacturing locally means faster turnaround times, better quality control, and the ability to produce custom sizes to suit any window.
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
                name: "What are Roman blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Roman blinds are a window covering made from fabric that folds into horizontal pleats when raised. They combine the softness of curtains with the practicality of blinds.",
                },
              },
              {
                "@type": "Question",
                name: "Can Roman blinds be motorised?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes — Roman blinds can be motorised using Somfy or Alpha motors, controllable via remote, smartphone, or smart home systems like Alexa and Google Home.",
                },
              },
              {
                "@type": "Question",
                name: "Do you manufacture Roman blinds in Melbourne?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes — all our Roman blinds are custom made in our Clayton factory, which has been producing high-quality window furnishings for over 70 years.",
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
    </Layout>
  );
};

export default RomanBlindsPage;
