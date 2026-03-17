import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Star, Truck, ChevronLeft, ChevronRight, HelpCircle, Download, Zap } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";

// Roller blind images
import blockoutRollerBlinds from "@/assets/roller-blinds/blockout-roller-blinds.jpg";
import sunscreenRollerBlinds from "@/assets/roller-blinds/sunscreen-roller-blinds.jpg";
import motorisedRollerBlinds from "@/assets/roller-blinds/motorised-roller-blinds.jpg";
import lightFilteringRollerBlinds from "@/assets/roller-blinds/light-filtering-roller-blinds.jpg";
import showroomRollerBlinds from "@/assets/roller-blinds/showroom-roller-blinds.jpg";
import doubleRollerBlinds from "@/assets/roller-blinds/double-roller-blinds.jpg";
import duoComboSheers from "@/assets/roller-blinds/duo-combo-sheers.jpg";
import heroBannerFallback from "@/assets/roller-blinds/hero-banner.jpg";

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
        <div className="container mx-auto px-6 lg:px-8">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">{caption || "Double Roller Blinds • Melbourne Project"}</p>
                </div>
              </motion.div>
            )}
            <div>{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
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

// Video section
const VideoSection = ({ videoId, title, className = "" }: { videoId: string; title: string; className?: string }) => (
  <div className={`relative aspect-video rounded-sm overflow-hidden group ${className}`}>
    <iframe
      src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&rel=0&modestbranding=1&playsinline=1&showinfo=0&iv_load_policy=3&controls=0`}
      title={title}
      className="absolute inset-0 w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </div>
);

const DoubleRollerBlindsPage = () => {
  const testimonials = getFeaturedTestimonials("blinds");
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
      <title>Double Roller Blinds Melbourne | Dual Day & Night Blinds | Tiptop Blinds</title>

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
            src={doubleRollerBlinds}
            alt="Double roller blinds in a modern Melbourne home"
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
              Double <em className="italic">Roller Blinds</em>
            </motion.h1>

            <motion.p
              className="text-xl text-primary-foreground/85 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              Combine the best of both worlds — two roller blinds on one bracket for optimal day and night privacy, light control, and thermal insulation.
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

      {/* ── BLOCK 1: COMBINE THE BEST OF BOTH WORLDS ── */}
      <AnimatedSection
        imageUrl={duoComboSheers}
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
        imageUrl={sunscreenRollerBlinds}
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
        imageUrl={blockoutRollerBlinds}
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
        image1={motorisedRollerBlinds}
        image2={lightFilteringRollerBlinds}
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
                  <p className="text-3xl font-serif font-medium text-accent">500+</p>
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
            <Button asChild variant="brass" size="lg">
              <Link to="/showroom">
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 7: RELATED PRODUCTS ── */}
      <DualImageSection
        image1={duoComboSheers}
        image2={blockoutRollerBlinds}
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
      <script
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
    </Layout>
  );
};

export default DoubleRollerBlindsPage;
