import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Truck, Smartphone, Mic, Wifi, Watch, HelpCircle } from "lucide-react";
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
import smartphoneApp from "@/assets/motorised-accessories/smartphone-app.png";
import remoteControl from "@/assets/motorised-accessories/remote-control.png";
import showroomDemo from "@/assets/motorised-accessories/showroom-demo.jpg";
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
                  <p className="text-xs text-muted-foreground">{caption || "Motorisation Accessories • Tiptop Blinds"}</p>
                </div>
              </motion.div>
            )}
            <div className="px-6 lg:px-0 lg:pt-8">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Motorisation Accessories • Tiptop Blinds"}</p>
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

const motorisedAccessoriesJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Motorisation", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Motorised Accessories", "item": "https://tiptopblinds.com.au/products/motorisation/motorised-accessories" }] }] };

const MotorisedAccessoriesPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const testimonials = getFeaturedTestimonials("blinds");

  useEffect(() => {
    const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(motorisedAccessoriesJsonLd); s.id = "motorised-accessories-jsonld"; document.head.appendChild(s);
    return () => { document.getElementById("motorised-accessories-jsonld")?.remove(); };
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
      q: "What motorisation accessories does Tiptop offer?",
      a: "We offer a complete range of motorisation accessories including smartphone apps, multi-channel remote controls, wall-mounted switches, smart watch integration, sun sensors, wind sensors, programmable timers, and smart home hubs compatible with Google Home, Alexa, and Siri.",
    },
    {
      q: "Can I control my motorised blinds with my phone?",
      a: "Yes. Our Somfy and Alpha motor systems come with dedicated smartphone apps that allow you to control all your motorised blinds, curtains, and outdoor systems from your phone. You can group blinds by room, set schedules, and control them remotely from anywhere.",
    },
    {
      q: "Are your accessories compatible with Google Home and Alexa?",
      a: "Absolutely. All our motorisation systems integrate seamlessly with Google Home, Amazon Alexa, and Apple Siri. Simply pair your motorised blinds through the app, then use voice commands to open, close, or adjust your window furnishings hands-free.",
    },
    {
      q: "What are sun and wind sensors?",
      a: "Sun sensors automatically adjust your blinds based on UV levels — extending when the sun is strong and retracting when it's overcast. Wind sensors are primarily used with outdoor systems like awnings, automatically retracting them in high winds to prevent damage. Both sensors provide set-and-forget convenience.",
    },
    {
      q: "Do I need a hub for smart home integration?",
      a: "It depends on your motor type. Some Somfy motors connect directly via Wi-Fi, while others require a small hub (such as the Somfy TaHoma or Connexoon) to bridge the connection to your smart home ecosystem. Our consultants will recommend the right setup for your needs.",
    },
    {
      q: "Can I use a remote control instead of an app?",
      a: "Yes. We offer a range of multi-channel remote controls and wall-mounted switches for those who prefer a simpler, dedicated control method. Remotes can operate individual blinds or groups of blinds simultaneously with the press of a button.",
    },
    {
      q: "Can I see the accessories in action before purchasing?",
      a: "Yes! Visit our Clayton showroom to see all motorisation accessories demonstrated live. Our team will show you voice-activated controls, app integration, remote operations, and sensor functionality so you can choose the option that best suits your lifestyle.",
    },
  ];


  useEffect(() => {
    document.title = "Motorisation Accessories Melbourne | Smart Home Controls | Tip Top Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Smart home motorisation accessories for blinds & curtains. Remotes, hubs, sensors & voice control. Expert setup in Melbourne.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Motorisation Accessories Melbourne | Smart Home Controls | Tip Top Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Smart home motorisation accessories for blinds & curtains. Remotes, hubs, sensors & voice control. Expert setup in Melbourne.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/motorisation/accessories");
    return () => {
      document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne";
    };
  }, []);

  return (
    <Layout>
      {/* SEO */}
      <title>Motorisation Accessories Melbourne | Smart Blinds Control | Tiptop Blinds</title>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img src={showroomDemo} alt="Motorisation accessories and smart home controls for blinds and curtains" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Motorisation Accessories
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── BLOCK 1: NEXT-LEVEL ACCESSORIES ── */}
      <AnimatedSection
        imageUrl={smartphoneApp}
        imagePosition="left"
        caption="Smartphone App • Motorisation Control"
      >
        <span className="label-uppercase block mb-4">Smart Control</span>
        <h2 className="heading-section text-foreground mb-6">
          Next-Level Accessories for <em className="italic">Motorisation</em>
        </h2>
        <p className="text-body mb-6">
          Motorisation brings the luxury of total convenience, and at Tiptop Blinds, we've taken this convenience one step further. Our accessories for motorisation pair the remote control to your smartphone, smart watch, Google Home or Alexa, allowing you to adjust your blinds with the simplicity of a tap — or a voice command.
        </p>
        <p className="text-body mb-6">
          Whether you prefer the tactile simplicity of a dedicated remote, the versatility of smartphone control, or the hands-free convenience of voice activation, we have the perfect accessory to complement your motorised window furnishings. Our range of accessories is designed to integrate seamlessly with all Tiptop motorised systems.
        </p>
        <p className="text-body mb-6">
          From sun sensors that automatically adjust your blinds based on UV levels, to programmable timers that align with your daily routine, our accessories transform motorised blinds from a luxury feature into an effortless part of your everyday life.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Smartphone apps",
            "Voice commands",
            "Sun & wind sensors",
            "Multi-channel remotes",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
        <Button asChild variant="premium" className="mt-8">
          <Link to="/contact">
            Book a Free Consultation
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* ── BLOCK 2: COUCH CONTROL ── */}
      <DualImageSection
        image1={remoteControl}
        image2={showroomDemo}
        imagePosition="right"
        caption="Remote Controls & Smart Home Integration"
      >
        <span className="label-uppercase block mb-4">Effortless Living</span>
        <h2 className="heading-section text-foreground mb-6">
          Activate Your Motorised Blinds from the <em className="italic">Comfort of Your Couch</em>
        </h2>
        <p className="text-body mb-6">
          Pair your motorised blinds, curtains, or external system to your phone or smart tech, including Siri, Google Home and Alexa. Power your motorised blinds from the comfort of your home or as you relax and enjoy the outdoors.
        </p>
        <p className="text-body mb-6">
          With the range of options and technology available today, all Tiptop motorised systems are designed to be operated remotely, so you can protect your home from the harsh elements no matter where you are. Group your blinds by room, schedule automated routines, or control individual blinds — all from a single interface.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Smartphone</span>
          </div>
          <div className="flex items-center gap-2">
            <Mic className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Voice Control</span>
          </div>
          <div className="flex items-center gap-2">
            <Watch className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Smart Watch</span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-foreground">Wi-Fi Hub</span>
          </div>
        </div>
      </DualImageSection>

      {/* ── BLOCK 3: SHOWROOM DEMO ── */}
      <AnimatedSection
        imageUrl={showroomDemo}
        imagePosition="right"
        caption="Clayton Showroom • Live Motorisation Demo"
      >
        <span className="label-uppercase block mb-4">See It in Action</span>
        <h2 className="heading-section text-foreground mb-6">
          See Us Operate Our Showroom Blinds with a Simple <em className="italic">Voice Command</em>
        </h2>
        <p className="text-body mb-6">
          Visit our Clayton showroom to see our motorised blinds, curtains and external systems in action. In our custom-built showroom, we demonstrate the convenience of the various operating systems enabling you to select the option that best suits you.
        </p>
        <p className="text-body mb-6">
          At Tiptop we understand that technology is not a one size fits all and we cater to all lifestyle requirements. Test our voice activated control systems or try our easy-to-operate remotes. Whatever your preference, our team is available to guide and advise you on the best solution for you.
        </p>
        <p className="text-body mb-6">
          Tiptop Blinds creates ultimate luxury in each of our designs, and we've elevated this philosophy to offer ultimate convenience tailor made for your needs. Experience the difference that premium motorisation accessories make — from the smooth, whisper-quiet operation to the intuitive smart home integration.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            "Live demonstrations",
            "Expert guidance",
            "Try before you buy",
            "All systems on display",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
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
            Experience Smart Home Control at Our <em className="italic">Showroom</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Visit our state-of-the-art showroom in Clayton to experience every motorisation accessory first-hand. Our expert consultants will help you find the perfect control solution for your home.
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
              Motorisation Accessories <em className="italic">FAQs</em>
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
            Ready to Upgrade Your <em className="italic">Smart Home?</em>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Get expert advice on motorisation accessories. Visit our showroom or book a free consultation to find the perfect control solution for your home.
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
      <CalendlyDialog />
      <MotorisedBlindsOfferPopup triggerDelay={3000} alwaysShow />
    </Layout>
  );
};

export default MotorisedAccessoriesPage;
