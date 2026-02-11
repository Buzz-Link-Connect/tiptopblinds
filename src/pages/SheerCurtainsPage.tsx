import { Link } from "react-router-dom";
import { ArrowRight, Check, Play, MapPin, Clock, Award, Shield, Star, Truck, Upload, ChevronLeft, ChevronRight, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";
import heroBanner from "@/assets/hero-banner.jpg";
import sheerCurtainsWhite from "@/assets/sheer-curtains-white.png";
import showroomHero from "@/assets/showroom-hero.jpg";
import linenSheers from "@/assets/linen-sheers.jpeg";
import linenBlendSheers from "@/assets/linen-blend-sheers.jpg";

// Premium animated section component with parallax
const AnimatedSection = ({ 
  children, 
  className = "",
  imageUrl,
  imagePosition = "right",
  overlayText = false,
}: { 
  children: React.ReactNode; 
  className?: string;
  imageUrl?: string;
  imagePosition?: "left" | "right";
  overlayText?: boolean;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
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
        <motion.div 
          className="absolute inset-0"
          style={{ scale }}
        >
          <img 
            src={imageUrl} 
            alt="" 
            className="w-full h-full object-cover"
          />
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
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${imagePosition === "left" ? "lg:flex-row-reverse" : ""}`}>
            {imagePosition === "left" && (
              <motion.div 
                className="relative overflow-hidden rounded-sm aspect-[3/4]"
                style={{ y }}
              >
                <motion.img 
                  src={imageUrl} 
                  alt="" 
                  className="w-full h-full object-cover"
                  style={{ scale }}
                />
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">Sheer Curtains • Melbourne Project</p>
                </div>
              </motion.div>
            )}
            <div>
              {children}
            </div>
            {imagePosition === "right" && (
              <motion.div 
                className="relative overflow-hidden rounded-sm aspect-[3/4]"
                style={{ y }}
              >
                <motion.img 
                  src={imageUrl} 
                  alt="" 
                  className="w-full h-full object-cover"
                  style={{ scale }}
                />
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <p className="text-xs text-muted-foreground">Sheer Curtains • Melbourne Project</p>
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
      <div className="container mx-auto px-6 lg:px-8">
        {children}
      </div>
    </motion.section>
  );
};

// Video embed component
const VideoSection = ({ 
  videoId, 
  title,
  className = "" 
}: { 
  videoId: string; 
  title: string;
  className?: string;
}) => {
  return (
    <div className={`relative aspect-video rounded-sm overflow-hidden group ${className}`}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
        title={title}
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

// Trust indicator badge
const TrustBadge = ({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) => (
  <div className="flex items-center gap-2 text-primary-foreground/90">
    <Icon className="w-5 h-5 text-accent" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

const videos = [
  { videoId: "uyq1jJS0vvU", title: "Transform Your Space with Beautiful Curtains" },
  { videoId: "ioBiDX8-PDw", title: "Stunning Curtains for Every Room" },
  { videoId: "fQRKdxWM33Q", title: "Curtain Styles to Suit Every Room" },
  { videoId: "rVfy5gXgwIA", title: "Beautiful Curtains for Every Home" },
  { videoId: "VVGVinom1B8", title: "As Seen On The Block" },
];

const VideoCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {videos.map((video) => (
            <div key={video.videoId} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_48%] lg:flex-[0_0_31.5%]">
              <VideoSection videoId={video.videoId} title={video.title} />
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => emblaApi?.scrollPrev()}
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-md flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-30"
        disabled={!canScrollPrev}
        aria-label="Previous videos"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => emblaApi?.scrollNext()}
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-md flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-30"
        disabled={!canScrollNext}
        aria-label="Next videos"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

const SheerCurtainsPage = () => {
  const testimonials = getFeaturedTestimonials("curtains");
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  return (
    <Layout>
      {/* Hero Section with Parallax Zoom */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          <img 
            src={heroBanner} 
            alt="Elegant sheer curtains in a modern Australian home" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
        </motion.div>
        
        <motion.div 
          className="container relative z-10 mx-auto px-6 lg:px-8 pt-32"
          style={{ opacity: heroOpacity }}
        >
          <div className="max-w-3xl">
            <motion.span 
              className="label-uppercase inline-block mb-4 text-accent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Melbourne's Sheer Curtain Specialists
            </motion.span>
            
            <motion.h1 
              className="heading-display text-primary-foreground mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Sheer Curtains for <em className="italic">Beautiful</em> Melbourne Homes
            </motion.h1>
            
            <motion.p 
              className="text-xl text-primary-foreground/85 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              Transform your living spaces with custom-made sheer curtains. Expertly measured, 
              crafted in our Clayton factory, and professionally installed with a 5-year warranty.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
            >
              <Button asChild variant="brass" size="xl">
                <Link to="/contact">
                  Book a Free Measure & Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/contact">
                  <MapPin className="w-5 h-5 mr-2" />
                  Visit Clayton Showroom
                </Link>
              </Button>
            </motion.div>
            
            {/* Trust Indicators */}
            <motion.div 
              className="flex flex-wrap gap-6"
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

      {/* Video Gallery Carousel */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Work</span>
            <h2 className="heading-subsection text-foreground">Sheer Curtain Installations</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* White Sheer Curtains Section */}
      <AnimatedSection 
        imageUrl={sheerCurtainsWhite}
        imagePosition="right"
      >
        <span className="label-uppercase block mb-4">Most Popular Choice</span>
        <h2 className="heading-section text-foreground mb-6">
          White Sheer Curtains for Timeless <em className="italic">Light and Style</em>
        </h2>
        <p className="text-body mb-6">
          White sheer curtains continue to be Melbourne's most sought-after window furnishing. 
          Whether you're searching for white sheer curtains, white linen curtains, or the popular 
          white S-fold curtains, shades of white remain the number one choice for homeowners 
          renovating or building new homes across Melbourne's eastern and south-eastern suburbs.
        </p>
        <p className="text-body mb-6">
          For over five years, white curtains have dominated interiors for their ability to make 
          a space feel brighter, bigger, cleaner and more open. Especially when installed wall-to-wall 
          and ceiling-to-floor, white sheers enhance the sense of space without competing with your 
          décor. They filter harsh sunlight beautifully while preserving your connection to the 
          outdoors — perfect for Melbourne's variable climate where you want natural light without 
          the glare.
        </p>
        <div className="flex flex-wrap gap-4 mb-8">
          <Button asChild variant="premium">
            <Link to="/products/curtains/s-fold-curtains">
              Explore S-Fold Curtains
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Upload className="w-4 h-4 text-accent" />
          <span>Upload your plans for a free quote</span>
        </div>
      </AnimatedSection>

      {/* Showroom CTA - Break up content */}
      <AnimatedSection 
        imageUrl={showroomHero}
        overlayText={true}
        className=""
      >
        <div className="max-w-2xl">
          <span className="label-uppercase block mb-4 text-accent">Visit Us</span>
          <h2 className="heading-section text-primary-foreground mb-6">
            Experience Our Fabrics at the Clayton Showroom
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Touch and feel our extensive fabric library. Our design consultants are ready to 
            help you choose the perfect sheer curtains for your home. See our motorised 8-metre 
            S-fold display in action.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="brass" size="lg">
              <Link to="/contact">
                <MapPin className="w-5 h-5 mr-2" />
                Book Showroom Visit
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* Linen Sheer Curtains */}
      <AnimatedSection 
        imageUrl={linenSheers}
        imagePosition="left"
      >
        <span className="label-uppercase block mb-4">Natural Luxury</span>
        <h2 className="heading-section text-foreground mb-6">
          Linen Sheer Curtains – A Natural Fibre Loved in <em className="italic">Melbourne Homes</em>
        </h2>
        <p className="text-body mb-6">
          In 2025, pure linen is the most sought-after fabric for sheer curtains across Melbourne, 
          favoured by interior designers, architects, and homeowners building or renovating. Its 
          growing popularity reflects a wider shift toward natural, sustainable materials in 
          Australian interiors — homeowners want fabrics that feel as good as they look.
        </p>
        <p className="text-body mb-6">
          Linen curtains are made from natural flax fibres, offering a raw, organic beauty that 
          no synthetic fabric can replicate. The soft crinkle and relaxed drape of linen give it 
          a unique, lived-in look that linen lovers really appreciate. Over time, linen softens 
          further with each wash, developing a character that synthetic sheers simply cannot match. 
          Whether paired with S-fold or pinch pleat headings, pure linen sheers add warmth and 
          texture to any room.
        </p>
        <ul className="space-y-3 mb-8">
          {[
            "Natural flax fibre with organic beauty",
            "Soft crinkle and relaxed drape",
            "Beautiful with all heading styles",
            "James Dunlop Laconia Air, Warwick Linea Portofino available"
          ].map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span className="text-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Button asChild variant="premiumOutline">
          <Link to="/products/curtains">
            View All Curtain Options
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* Second Video Section */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-uppercase block mb-4 text-accent">See the Difference</span>
              <h2 className="heading-section text-primary-foreground mb-6">
                Watch Our Curtain Transformations
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-8">
                See how our sheer curtains transform Melbourne homes. From modern apartments 
                to heritage residences, discover the elegance of custom-made window furnishings.
              </p>
              <div className="flex items-center gap-6 text-primary-foreground/80">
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
            <div>
              <VideoSection videoId="rVfy5gXgwIA" title="Beautiful Curtains for Every Home" />
            </div>
          </div>
        </div>
      </section>

      {/* Linen Blend Section */}
      <AnimatedSection 
        imageUrl={linenBlendSheers}
        imagePosition="right"
      >
        <span className="label-uppercase block mb-4">Best Value</span>
        <h2 className="heading-section text-foreground mb-6">
          Linen Blend Sheer Curtains – <em className="italic">Affordable Style</em>
        </h2>
        <p className="text-body mb-6">
          Linen blend fabrics are by far the most popular choice for sheer curtains at Tip Top Blinds, 
          especially among Melbourne homeowners, designers, and architects looking to achieve a 
          high-end, designer look at an affordable price. These blends typically combine polyester 
          or viscose with linen, resulting in a fabric that holds its shape better and resists 
          creasing — ideal for larger windows and open-plan living areas.
        </p>
        <p className="text-body mb-6">
          These fabrics offer the best of both worlds — the organic texture, natural crinkle, and 
          sophistication of pure linen sheers, with added durability, stability, and a more 
          accessible price point. Unlike pure linen, blends maintain a more consistent drape 
          over time, making them a practical choice for high-traffic rooms like kitchens 
          and family living spaces.
        </p>
        <div className="bg-secondary p-6 rounded-sm mb-8">
          <p className="text-sm font-medium text-foreground mb-2">Featured in our Clayton Showroom:</p>
          <p className="text-muted-foreground">
            Zepel's Allusion cascading from cathedral-height ceiling with a deep 20cm hem, 
            available in 20+ colours including Pearl, Sesame and Rattan.
          </p>
        </div>
        <Button asChild variant="premium">
          <Link to="/contact">
            Get a Free Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* Motorised Curtains */}
      <AnimatedSection 
        imageUrl="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200"
        imagePosition="left"
      >
        <span className="label-uppercase block mb-4">Smart Home Ready</span>
        <h2 className="heading-section text-foreground mb-6">
          Motorised Sheer Curtains – Effortless Luxury for <em className="italic">Every Window</em>
        </h2>
        <p className="text-body mb-6">
          All our curtains — whether S-fold, wave fold, pencil pleat, or pinch pleat — can be motorised, 
          transforming them into electric curtains offering ultimate convenience and luxury. Motorisation 
          is especially popular for large bi-fold door openings and double-height windows where 
          manual operation would be impractical. With quiet, smooth motors from leading brands like 
          Somfy and Automate, your curtains glide open and closed at the touch of a button, on a 
          schedule, or with a simple voice command.
        </p>
        <ul className="space-y-3 mb-8">
          {[
            "Control with remote, app, or voice (Siri, Alexa, Google Home)",
            "Timer and scheduling options for energy efficiency",
            "Ideal for double-height windows and hard-to-reach areas",
            "Battery and hardwired options available"
          ].map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <span className="text-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Button asChild variant="premium">
          <Link to="/products/curtains/motorised-curtains">
            Learn About Motorisation
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </AnimatedSection>

      {/* Testimonials */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Customer Reviews</span>
            <h2 className="heading-section text-foreground mb-4">
              What Our Customers Say
            </h2>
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

      {/* FAQ Section */}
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
                <AccordionTrigger className="text-left text-base">How can I make my living room look brighter without sacrificing privacy?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Choose sheer curtains in an S-fold heading style, in white or off-white. A very sheer, transparent fabric lets the eye travel through to outdoor views while offering privacy and still diffusing glare—making the space feel brighter, fresher, and more spacious.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-left text-base">Are sheer curtains still in style for 2025 and beyond?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Yes—absolutely. Sheer curtains are here to stay. Almost every window needs daytime privacy or sun protection, and sheer curtains offer both with effortless elegance, soft light diffusion, and a timeless, layered look that completes any interior.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-left text-base">What are the best curtains for a minimalist or coastal-style home?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  White or off-white sheer curtains in a linen blend suit both styles perfectly. In an S-fold heading, wall-to-wall and ceiling-to-floor, the transparent fabric with delicate texture and organic creasing adds softness, lightness, and a relaxed, natural feel.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-left text-base">Can you see through sheer curtains from the outside during the day?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  No, during the day, when the main light source is outside, sheer curtains block the view in. But at night, when it's dark outside and lights are on inside, sheer curtains become transparent and do not provide privacy.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger className="text-left text-base">What are some modern alternatives to heavy, traditional drapes?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Sheer curtains in an S-fold heading style offer a light, elegant alternative. They diffuse daylight, preserve views, and suit contemporary interiors. For full blockout, add a lining behind or choose double curtains with sheer at the front and blockout behind.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger className="text-left text-base">What is the most durable and easy-to-clean fabric for sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  100% polyester fabrics are the most durable—sunlight won't damage them over time. They're easy to maintain with spot cleaning, and some can be machine washed on delicate or dry-cleaned. Popular options include Nettex Bali and Vevey, Zepel Graceful and Charles Parsons Drake.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-7">
                <AccordionTrigger className="text-left text-base">How do I accurately measure my windows for custom-made sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Measure the width and the drop, and decide if the curtains will sit just off the floor, touch the floor, or puddle. Choose left, right, or center opening. Go wall-to-wall and ceiling-to-floor. Tiptop Blinds offers complimentary professional measure and install.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-8">
                <AccordionTrigger className="text-left text-base">What is the difference between S-fold, S-track, and pinch pleat sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  S-fold and S-track refer to the same modern wave-like curtain heading. Pinch pleat curtains, a more classic style from the 80s and 90s, come in double or triple pleats and are still popular today in classic and traditional homes made from contemporary fabrics.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-9">
                <AccordionTrigger className="text-left text-base">Do sheer curtains actually provide any insulation or UV protection?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  No, sheer curtains don't provide insulation as heat and cold easily pass through the fabric. However, they do offer some UV protection by creating a barrier that helps prevent furniture and flooring from fading or discoloration caused by direct sunlight.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-10">
                <AccordionTrigger className="text-left text-base">How do you properly layer sheer curtains behind blockout curtains or blinds?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  There are three ways: first, blockout roller blinds on the window with sheer curtains wall-to-wall; two curtain tracks with sheer curtains in front and blockout curtains behind; third, sheer curtains closest to the window with beautiful blockout drapes in front.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-11">
                <AccordionTrigger className="text-left text-base">What is a realistic price for sheer curtains for a large sliding door in Melbourne?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  For a three-metre-wide sliding door, expect to pay around $1,000 for S-fold sheer curtains in linen-look polyester fabric. This price from Tiptop Blinds includes an on-site measure and professional installation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-12">
                <AccordionTrigger className="text-left text-base">Which companies offer free fabric samples for sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  At Tiptop Blinds' Clayton showroom, you can take free fabric samples of sheer curtains to help you decide. If a fabric isn't available in-store, simply request a sample, and we'll post it to you free of charge.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-13">
                <AccordionTrigger className="text-left text-base">What's the best way to get creases and wrinkles out of new sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Simply hang the curtains and let gravity naturally straighten the fabric. Linen blend or 100% linen curtains will have some creasing even after hanging, which is a beautiful, inherent characteristic cherished by linen lovers.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-14">
                <AccordionTrigger className="text-left text-base">How should I wash and care for my linen sheer curtains to prevent shrinking?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Do not wash linen sheer curtains yourself. Always call a professional curtain cleaner to remove and dry clean them off-site. Check and follow your supplier's specific care instructions carefully to avoid damage or shrinking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-15">
                <AccordionTrigger className="text-left text-base">What kind of curtain rod works best for lightweight sheer S-fold curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  When people say curtain rods, they usually mean decorative rods meant to be seen, not minimalist ceiling tracks. Vanda offers elegant rods with ball or mushroom finials and optional rings, while other brands also provide stylish options in black, brushed nickel, bronze, and many other finishes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-16">
                <AccordionTrigger className="text-left text-base">What are some elegant ways to tie back or style sheer curtains?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Fabric tiebacks made from the same curtain fabric are the most popular choice. Additionally, contemporary metal holdbacks mounted on the wall offer a stylish way to drape curtains casually while keeping them neatly pulled back.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>

        {/* FAQ JSON-LD Schema */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How can I make my living room look brighter without sacrificing privacy?", "acceptedAnswer": { "@type": "Answer", "text": "Choose sheer curtains in an S-fold heading style, in white or off-white." }},
            { "@type": "Question", "name": "Are sheer curtains still in style for 2025 and beyond?", "acceptedAnswer": { "@type": "Answer", "text": "Yes—absolutely. Sheer curtains are here to stay." }},
            { "@type": "Question", "name": "Can you see through sheer curtains from the outside during the day?", "acceptedAnswer": { "@type": "Answer", "text": "No, during the day sheer curtains block the view in. But at night they become transparent." }},
            { "@type": "Question", "name": "What is a realistic price for sheer curtains for a large sliding door in Melbourne?", "acceptedAnswer": { "@type": "Answer", "text": "For a three-metre-wide sliding door, expect to pay around $1,000 for S-fold sheer curtains including measure and installation." }},
            { "@type": "Question", "name": "What is the difference between S-fold, S-track, and pinch pleat sheer curtains?", "acceptedAnswer": { "@type": "Answer", "text": "S-fold and S-track refer to the same modern wave-like curtain heading. Pinch pleat is a more classic style." }}
          ]
        }) }} />
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="heading-section text-primary-foreground mb-6">
              Ready to Transform Your Home?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Book your complimentary in-home measure and quote. Our expert consultants will 
              help you choose the perfect sheer curtains for your space.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button asChild variant="brass" size="xl">
                <Link to="/contact">
                  Book Free Measure & Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/contact">
                  Visit Clayton Showroom
                </Link>
              </Button>
            </div>
            
            {/* Trust Messages */}
            <div className="flex flex-wrap justify-center gap-6 text-primary-foreground/70 text-sm">
              <span>✓ Free measure and installation</span>
              <span>✓ Family business for 70 years</span>
              <span>✓ 5 year warranty</span>
              <span>✓ Australian made</span>
              <span>✓ Competitive prices</span>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default SheerCurtainsPage;
