import { contentImageAlt } from "@/lib/contentImageAlt";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Truck, Smartphone, Zap, Battery, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/hooks/useCalendly";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import { MotorisedBlindsOfferPopup } from "@/components/LazyPopups";
import MotorisedRollerBlindsOffer from "@/components/MotorisedRollerBlindsOffer";
import RollerTypeProjects from "@/components/roller/RollerTypeProjects";

// Images
import heroConvenience from "@/assets/motorised-blinds/hero-convenience.jpg";
import smartphoneControl from "@/assets/motorised-blinds/smartphone-control.jpg";
import automatedBlinds from "@/assets/motorised-blinds/automated-blinds.jpg";
import showroomHeroBanner from "@/assets/showroom/showroom-hero-banner.png";
import motorisedRollerBlinds from "@/assets/roller-blinds/motorised-roller-blinds.jpg";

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
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Motorised roller blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Motorised Roller Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0 lg:pt-8">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={contentImageAlt(imageUrl, "Motorised roller blinds", caption)} className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Motorised Roller Blinds • Melbourne Project"}</p>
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
        <img loading="lazy" decoding="async" src={image1} alt={contentImageAlt(image1, "Motorised roller blinds")} className="w-full h-full object-cover" />
      </motion.div>
      <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-12" style={{ y: y2 }}>
        <img loading="lazy" decoding="async" src={image2} alt={contentImageAlt(image2, "Motorised roller blinds")} className="w-full h-full object-cover" />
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

const motorisedRollerBlindsJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Motorisation", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Motorised Roller Blinds", "item": "https://tiptopblinds.com.au/products/motorisation/motorised-roller-blinds" }] }, { "@type": "Product", "name": "Motorised Roller Blinds Melbourne", "description": "Smart motorised roller blinds with Somfy motors and home automation integration. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tiptop Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "400", "highPrice": "1500" } }] };

const MotorisedRollerBlindsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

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

  const faqs = [
    {
      q: "How much do motorised roller blinds cost?",
      a: "Roller blind motors are priced at approximately $250 per blind, with the maximum width being 3 metres. In some cases, two blinds can be linked to a single motor, reducing the overall cost. This makes motorisation one of the most affordable smart home upgrades available.",
    },
    {
      q: "What's the difference between hardwired and battery-operated motors?",
      a: "Hardwired motors connect to your home's electrical system for a permanent, maintenance-free solution — ideal for new builds and renovations. Battery-operated motors are wireless and easier to install, requiring recharging every 4–6 months depending on usage. Both options are compatible with smart home systems.",
    },
    {
      q: "Can I retrofit motors to my existing roller blinds?",
      a: "Yes! We can retrofit motors into existing roller blinds, making it easy to add luxury and convenience without replacing your current window furnishings. Our technicians will assess your existing blinds and recommend the best motorisation option.",
    },
    {
      q: "Are motorised blinds compatible with smart home systems?",
      a: "Absolutely. We use Acmeda and Somfy motors which are fully compatible with Google Home, Alexa, smartphones, smartwatches and most home automation systems. You can schedule your blinds to open and close automatically throughout the day.",
    },
    {
      q: "Do I need an electrician for installation?",
      a: "For hardwired installations, yes — our trusted electrician will wire your blinds neatly and efficiently. For battery-operated motors, no electrician is needed — they require no hardwiring and no drilling, making them the easiest upgrade you can make to your home.",
    },
    {
      q: "What is the maximum width for motorised roller blinds?",
      a: "The maximum width for a single motorised roller blind is 3 metres. For wider windows, we can install multiple blinds side by side, each with its own motor or linked together for synchronised operation.",
    },
    {
      q: "How many remotes do I need?",
      a: "We recommend one remote per bedroom for individual control, and a 5 or 15-channel remote for shared living spaces. This allows you to control multiple blinds individually or all at once with a single click.",
    },
  ];


  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Motorised roller blinds with smart home integration. Somfy & Automate motors. Custom made in Melbourne. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Motorised Roller Blinds Melbourne | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Motorised roller blinds with smart home integration. Somfy & Automate motors. Custom made in Melbourne. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/motorisation/motorised-roller-blinds");
    return () => {
    };
  }, []);

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(motorisedRollerBlindsJsonLd) }} />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={motorisedRollerBlinds} alt="Motorised roller blinds in a modern Melbourne living room" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Motorised Roller Blinds
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      <MotorisedRollerBlindsOffer variant="banner" />

      {/* ── BLOCK 1: CONVENIENCE OF MOTORISATION ── */}
      <AnimatedSection
        imageUrl={heroConvenience}
        imagePosition="left"
        caption="Motorised Roller Blinds • Melbourne Residence"
      >
        <span className="label-uppercase block mb-4">Smart Living</span>
        <h2 className="heading-section text-foreground mb-6">
          Experience the Convenience of <em className="italic">Motorisation</em>
        </h2>
        <p className="text-body mb-6">
          Acmeda and Somfy motors add affordable luxury to all our roller blind ranges. Motorisation allows you to raise and lower numerous shades in unison, providing a sleek and easy-to-use upscale addition to your home. There are two ways to motorise blinds — hardwired, which connects to your home's electrical system, and battery-operated, which is wireless and easier to install.
        </p>
        <p className="text-body mb-6">
          Battery motors typically need recharging every 4–6 months, depending on how often they are raised. Preset the timing of the opening and closing of your blinds for optimum privacy and security. With motorised roller blinds, chains are no longer required, allowing for minimal, clean window openings with absolute peace of mind.
        </p>
        <p className="text-body mb-6">
          No chains also make them safer and more visually appealing, especially on wide windows or sliding doors where multiple blinds are used and chains would otherwise hang in the middle. A stylish, functional upgrade perfect for Melbourne homes.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "No chains required",
            "Child & pet safe",
            "Smart home compatible",
            "Energy efficient",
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

      {/* ── BLOCK 2: SMARTPHONE CONTROL ── */}
      <DualImageSection
        image1={smartphoneControl}
        image2={automatedBlinds}
        imagePosition="right"
        caption="Motorised Blinds • Smart Home Integration"
      >
        <span className="label-uppercase block mb-4">Smart Control</span>
        <h2 className="heading-section text-foreground mb-6">
          Control Your Blinds with Your <em className="italic">Smartphone</em>
        </h2>
        <p className="text-body mb-6">
          At Tiptop Blinds we offer our Melbourne clients three convenient ways to motorise roller blinds. First, for all new builds and renovations, the recommendation is to involve us early — before the plaster goes up. We provide molex cables for the electrician to install during the rough-in phase, leaving a small wire exposed after plastering. Our roller blind installers connect the blinds directly to the molex cable.
        </p>
        <p className="text-body mb-6">
          Our service includes sending a consultant to discuss the molex cable placement with the builder, site supervisor or electrician to ensure that everything is installed in the perfect location, saving you the cost of an electrician post handover.
        </p>
        <p className="text-body mb-6">
          Second, if your new motorised roller blinds are installed in an existing home, our trusted electrician will wire your blinds neatly and efficiently, ensuring a professional and clean installation. Lastly, battery-operated motors offer a flexible, wire-free option, ideal where wiring isn't practical or if you want to avoid the cost of an electrician.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">App Control</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Alexa & Google Home</span>
          </div>
        </div>
      </DualImageSection>

      {/* ── BLOCK 3: AUTOMATED BLINDS ── */}
      <AnimatedSection
        imageUrl={automatedBlinds}
        imagePosition="right"
        caption="Motorised Blinds • Automated Living"
      >
        <span className="label-uppercase block mb-4">Everyday Luxury</span>
        <h2 className="heading-section text-foreground mb-6">
          Add Automated Blinds to <em className="italic">Your Home</em>
        </h2>
        <p className="text-body mb-6">
          Motorised roller blinds continue to be an increasingly popular choice for Melbourne homeowners, offering everyday luxury, convenience and smart functionality at an affordable price of approximately $250 per roller blind. An average of 70% of the blockout and sunscreen roller blinds manufactured in our Clayton factory are motorised, delivering a sleek, cordless finish. We can also retrofit motors into existing roller blinds, making it easy to add luxury without replacing your current window furnishings.
        </p>
        <p className="text-body mb-6">
          In 2025, we're seeing a clear trend: Melbourne homeowners are motorising blockout roller blinds behind manual sheer curtains in bedrooms. This setup allows the sheer curtain to stay in place for soft, diffused light and daytime privacy, while the blockout roller blind opens and closes effortlessly at the touch of a button each morning and night.
        </p>
        <p className="text-body mb-6">
          We also recommend motorising roller blinds in hard-to-reach windows and in large, open-plan living areas featuring wall-to-wall windows. This enables the roller blinds to be lowered at the click of a button when it is dark outside and privacy is required, or in the morning when natural light is desired.
        </p>
        <Button asChild variant="premium" className="mt-4">
          <Link to="/gallery">
            View Our Gallery
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 4: PRICING & REMOTES ── */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <span className="label-uppercase block mb-4">Affordable Upgrade</span>
          <h2 className="heading-section text-foreground mb-6">
            From Approximately <em className="italic">$250 Per Blind</em>
          </h2>
          <p className="text-body mb-6">
            Roller blind motors are priced at approximately $250 per blind, with the maximum width being 3 metres. In some cases, two blinds can be linked to a single motor. Depending on the layout of your home, we recommend one remote per bedroom, and a 5 or 15-channel remote for shared living spaces, allowing you to control multiple blinds individually or all at once with a single click.
          </p>
          <p className="text-body mb-8">
            We use Acmeda and Somfy motors which are fully compatible with Google Home, Alexa, smartphones, smartwatches and most home automation systems. This allows you to schedule your blinds to open and close automatically, protecting your timber floors, carpets and furniture from Melbourne's harsh sun, improving your home's security and enhancing energy efficiency by regulating the home's temperature throughout the year, saving you money on energy bills.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: Battery,
                title: "Battery Operated",
                desc: "Wire-free, no electrician needed. Recharge every 4–6 months for hassle-free convenience.",
              },
              {
                icon: Zap,
                title: "Hardwired Motors",
                desc: "Permanent, maintenance-free solution connected to your home's electrical system.",
              },
              {
                icon: Smartphone,
                title: "Smart Home Ready",
                desc: "Compatible with Google Home, Alexa, smartphones and most automation systems.",
              },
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

      {/* ── WHY CHOOSE TIPTOP ── */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Why Tiptop</span>
            <h2 className="heading-section text-foreground">
              Melbourne's Trusted <em className="italic">Motorisation Specialists</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Factory Direct Pricing",
                desc: "Manufactured in our Clayton factory — no middlemen, just premium quality at competitive prices.",
              },
              {
                icon: Shield,
                title: "5 Year Warranty",
                desc: "Every motorised blind comes with our comprehensive warranty, covering motors and manufacturing.",
              },
              {
                icon: Truck,
                title: "Free Measure & Install",
                desc: "Our expert team handles everything from consultation to installation, ensuring a perfect fit every time.",
              },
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
      <AnimatedSection
        imageUrl={showroomHeroBanner}
        overlayText
      >
        <div className="max-w-2xl">
          <h2 className="heading-section text-primary-foreground mb-6">
            Visit Our <em className="italic">Showroom</em>
          </h2>
          <p className="text-lg text-primary-foreground/85 mb-8">
            Experience our complete range of motorised roller blinds at our Clayton showroom. Our expert consultants will demonstrate Acmeda and Somfy motors, smart home integration, and help you choose the perfect fabric and finish for your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="brass" size="xl" onClick={openCalendly}>
                Book a Showroom Visit
                <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">
                Request In-Home Consultation
              </Link>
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
              What Our Clients <em className="italic">Say</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </AnimatedSection>
      )}

      {/* ── FAQ ── */}
      <AnimatedSection className="bg-muted/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Common Questions</span>
            <h2 className="heading-section text-foreground">
              Frequently Asked <em className="italic">Questions</em>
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

      <RollerTypeProjects types={["motorised"]} typeLabel="motorised roller blind" pagePath="/products/motorisation/motorised-roller-blinds" />

      {/* ── FINAL CTA ── */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="heading-section text-foreground mb-6">
            Ready to Motorise Your <em className="italic">Roller Blinds?</em>
          </h2>
          <p className="text-body mb-8">
            Book a complimentary in-home consultation or visit our Clayton showroom to explore our full range of motorised roller blinds. Our experts will guide you through motor options, smart home integration, and fabric choices to find the perfect solution for your home.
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

      {/* FAQPage JSON-LD */}
      <script suppressHydrationWarning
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
      <CalendlyDialog />
      <MotorisedBlindsOfferPopup triggerDelay={3000} />
    </Layout>
  );
};

export default MotorisedRollerBlindsPage;
