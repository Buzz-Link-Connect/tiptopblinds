import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Truck, Smartphone, Zap, Timer, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import MotorisedBlindsOfferPopup from "@/components/MotorisedBlindsOfferPopup";

// Images
import luxuryMotorised from "@/assets/motorised-curtains/luxury-motorised.jpg";
import extensiveRange from "@/assets/motorised-curtains/extensive-range.jpg";
import windowCovers from "@/assets/motorised-curtains/window-covers.jpg";
import qualityMotorised from "@/assets/motorised-curtains/quality-motorised.jpg";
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
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Motorised Curtains • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0 lg:pt-8">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Motorised Curtains • Melbourne Project"}</p>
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

const motorisedCurtainsJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Motorisation", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Motorised Curtains", "item": "https://tiptopblinds.com.au/products/motorisation/motorised-curtains" }] }, { "@type": "Product", "name": "Motorised Curtains Melbourne", "description": "Smart motorised curtain tracks with home automation integration. Custom made and installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tip Top Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "500", "highPrice": "2000" }, "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" } }] };

const MotorisedCurtainsPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("curtains");

  useEffect(() => {
    const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(motorisedCurtainsJsonLd); s.id = "motorised-curtains-jsonld"; document.head.appendChild(s);
    return () => { document.getElementById("motorised-curtains-jsonld")?.remove(); };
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
      q: "Can motorisation be added to all curtain types?",
      a: "Yes! Motorisation can be added to our full range of curtains including sheer curtains, double curtains, blockout curtains, and S-fold curtains. Whether you have a single track or a dual track system, we can motorise both layers for complete control over light and privacy.",
    },
    {
      q: "How much do motorised curtains cost?",
      a: "Motorised curtain tracks start from approximately $350 per track, depending on the width and motor type. Battery-operated options are more affordable to install as they don't require an electrician, while hardwired systems provide a maintenance-free permanent solution.",
    },
    {
      q: "What's the difference between battery and hardwired motorised curtains?",
      a: "Battery-operated motors are wireless and can be easily retrofitted to existing curtain tracks — no electrician required. They need recharging every 4–6 months. Hardwired motors connect directly to your home's electrical system for a permanent, maintenance-free solution, ideal for new builds and renovations.",
    },
    {
      q: "Are motorised curtains compatible with smart home systems?",
      a: "Absolutely. We use Alpha and Somfy motors which integrate seamlessly with Google Home, Alexa, smartphones, and most home automation systems. You can set schedules, use voice commands, or control your curtains from anywhere via the app.",
    },
    {
      q: "Can I retrofit motorisation to my existing curtains?",
      a: "In many cases, yes. Our battery-operated motors can be retrofitted to existing curtain tracks without any rewiring or structural changes. Our consultants will assess your current setup and recommend the best motorisation option for your situation.",
    },
    {
      q: "Do motorised curtains have timers and sensors?",
      a: "Yes. Our motorised curtain systems support sun sensors and programmable timers, allowing your curtains to open and close automatically based on the time of day or sunlight levels. This enhances both convenience and energy efficiency in your home.",
    },
    {
      q: "How quiet are motorised curtains?",
      a: "Modern Alpha and Somfy motors are extremely quiet, producing minimal noise during operation. They're designed for residential use and won't disturb your daily activities or sleep — perfect for bedrooms and living areas.",
    },
  ];


  useEffect(() => {
    document.title = "Motorised Curtains Melbourne | Electric Curtain Tracks | Tip Top Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Electric motorised curtains for Melbourne homes. Smart home compatible. Whisper-quiet operation. Free measure & quote. Professional installation.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Motorised Curtains Melbourne | Electric Curtain Tracks | Tip Top Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Electric motorised curtains for Melbourne homes. Smart home compatible. Whisper-quiet operation. Free measure & quote. Professional installation.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/motorisation/motorised-curtains");
    return () => {
      document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne";
    };
  }, []);

  return (
    <Layout>
      {/* SEO */}
      <title>Motorised Curtains Melbourne | Smart Curtain Automation | Tiptop Blinds</title>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img src={luxuryMotorised} alt="Motorised curtains in a luxurious Melbourne living room" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Motorised Curtains
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BLOCK 1: LUXURY WITH MOTORISATION ── */}
      <AnimatedSection
        imageUrl={extensiveRange}
        imagePosition="left"
        caption="Motorised Curtains • Melbourne Residence"
      >
        <span className="label-uppercase block mb-4">Luxury Living</span>
        <h2 className="heading-section text-foreground mb-6">
          Creating a Sense of Luxury with <em className="italic">Motorisation</em>
        </h2>
        <p className="text-body mb-6">
          Motorisation can be added to our full range of curtains, double curtains and roller blind systems, creating a seamless upscale feel to your home. Easy-to-use motorisation allows our curtain systems to be remotely adjusted for different times of day — from wide-open views in the morning, sheers in the afternoon, and blockout in the evening.
        </p>
        <p className="text-body mb-6">
          At Tiptop, we provide affordable battery-operated or hardwired motorisation, allowing you to enjoy the easy adjustment of your curtains through the app, Google Home or Alexa. Luxury living has never been more attainable. Our motorised curtain solutions are designed to integrate seamlessly into your existing interior design, adding both convenience and sophistication.
        </p>
        <p className="text-body mb-6">
          Whether you're building a new home or upgrading an existing space, motorised curtains transform the way you interact with your living environment. No more reaching behind furniture or struggling with heavy drapes — simply tap your phone or speak a command, and your curtains respond instantly.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Battery or hardwired",
            "Google Home & Alexa",
            "Sun sensors & timers",
            "All curtain types",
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

      {/* ── BLOCK 2: EFFORTLESS CONTROL ── */}
      <DualImageSection
        image1={windowCovers}
        image2={qualityMotorised}
        imagePosition="right"
        caption="Motorised Curtains • Smart Home Integration"
      >
        <span className="label-uppercase block mb-4">Effortless Control</span>
        <h2 className="heading-section text-foreground mb-6">
          Giving You Effortless <em className="italic">Control</em>
        </h2>
        <p className="text-body mb-6">
          Motorisation can be added to our full range of curtain options, allowing your home to effortlessly switch between daytime and nighttime privacy. Open all curtains in tandem, or adjust between blockout and sheers across a whole living space at once.
        </p>
        <p className="text-body mb-6">
          Enjoy sun sensors and timers for preset functionality that allows you to effortlessly relax and enjoy your space. Program your curtains to open with the sunrise, close during the hottest part of the day for energy efficiency, and draw closed at dusk for complete privacy — all without lifting a finger.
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
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Timers & Sensors</span>
          </div>
        </div>
      </DualImageSection>

      {/* ── BLOCK 3: LATEST TECHNOLOGY ── */}
      <AnimatedSection
        imageUrl={qualityMotorised}
        imagePosition="right"
        caption="Motorised Curtains • Alpha & Somfy Motors"
      >
        <span className="label-uppercase block mb-4">Latest Technology</span>
        <h2 className="heading-section text-foreground mb-6">
          Using the Latest <em className="italic">Technology</em>
        </h2>
        <p className="text-body mb-6">
          Tiptop Blinds use the latest Alpha and Somfy motors to provide full motorisation to your curtains and roller blinds. Our battery-operated motors can be easily retrofitted when installing window furnishings in existing homes and spaces. Alternatively, for no-hassle use, our motors can be conveniently hardwired by our team of experienced electricians.
        </p>
        <p className="text-body mb-6">
          Tiptop sources the latest technology available locally and internationally, allowing you the choice of connecting with Google Home, Alexa or a range of easy-to-use remotes. No matter your stage of living, Tiptop Blinds can take your curtain and blind automation to the next level.
        </p>
        <p className="text-body mb-6">
          Our motors are whisper-quiet, energy-efficient, and built to last. With a 5-year warranty on all motorised components, you can enjoy the convenience of automated curtains with complete peace of mind.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Alpha & Somfy motors",
            "Retrofit available",
            "Whisper-quiet operation",
            "5-year motor warranty",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── THREE FEATURES STRIP ── */}
      <AnimatedSection className="bg-muted/30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Ensure a Perfect Fit</h3>
            <p className="text-body">
              Our team of experts will measure and install your motorised curtains to ensure the perfect fit every time. Whether you want to fit inside your window reveal or mount in a plaster pelmet to conceal a header, our technicians provide expert advice and an exact measure. Our dedication to customer satisfaction is sealed by our Impeccable Fit Guarantee.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Effortless Motorisation</h3>
            <p className="text-body">
              Tiptop offers the latest Somfy or Alpha motors for the ultimate in affordable home automation. Light sensors and timers enable full control of the opening and closing of your curtains to enhance your busy lifestyle. Control your window furnishings through Alexa or Google Home from your smartphone or our range of easy-to-use remotes.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Extensive Fabrics & Finishes</h3>
            <p className="text-body">
              You will be spoilt for choice with our large and luxurious selection of fabrics, tones, textures, hardware and finishes available to suit your needs. Choose from our wide selection of blockout, light filtering, sheer or sunscreen fabrics. Our extensive range is sourced from local and international suppliers, allowing you to fully customise your project.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* ── SHOWROOM CTA ── */}
      <AnimatedSection
        imageUrl={showroomHeroBanner}
        overlayText={true}
      >
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-primary-foreground/70">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Consult the Interior Design <em className="italic">Experts</em>
          </h2>
          <p className="text-lg text-primary-foreground/85 mb-4">
            Visit our Inspiration Showroom for an immersive design experience, where you can explore the latest trends, customisable options and allow our expert consultants to bring your vision to life.
          </p>
          <p className="text-lg text-primary-foreground/85 mb-8">
            Get a complimentary in-home consultation from our leading designers and receive a free measure & quote with expert product advice. Discover the best motorised curtain solutions for your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="brass" size="xl" onClick={openCalendly}>
                Book a Showroom Visit
                <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">Book a Home Consultation</Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── TESTIMONIALS ── */}
      {testimonials.length > 0 && (
        <AnimatedSection className="bg-muted/30">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Client Stories</span>
            <h2 className="heading-section text-foreground">
              What Our Clients <em className="italic">Say</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="premium">
              <Link to="/testimonials">
                Read More Reviews
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </AnimatedSection>
      )}

      {/* ── FAQ ── */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Common Questions</span>
            <h2 className="heading-section text-foreground">
              Frequently Asked <em className="italic">Questions</em>
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`} className="border border-border rounded-sm px-6">
                <AccordionTrigger className="text-left text-foreground hover:no-underline py-5">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span>{faq.q}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pl-8 pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>

      {/* ── FINAL CTA ── */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-4">
            Ready to Automate Your <em className="italic">Curtains?</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Remove the guesswork from your styling journey and let our in-house experts guide you in selecting the right motorised curtains for your space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/showroom">Visit Our Showroom</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }),
      }} />
      <CalendlyDialog />
      <MotorisedBlindsOfferPopup triggerDelay={3000} alwaysShow />
    </Layout>
  );
};

export default MotorisedCurtainsPage;
