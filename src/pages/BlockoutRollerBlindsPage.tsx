import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Clock, Phone, Shield, Truck, Award, ChevronLeft, ChevronRight, Play } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useCallback, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

// Downloaded images
import foldingArmAwnings from "@/assets/showroom/folding-arm-awnings.jpg";
import rollerBlindsDisplay from "@/assets/showroom/roller-blinds-display.jpg";
import nineMetreSheer from "@/assets/showroom/nine-metre-sheer.jpg";
import skylightBlinds from "@/assets/showroom/skylight-blinds.jpg";

// Existing project assets used as placeholders for images >10MB
import showroomHero from "@/assets/showroom-hero.jpg";
import blockoutRollerBlinds from "@/assets/roller-blinds/blockout-roller-blinds.jpg";
import doubleRollerBlinds from "@/assets/roller-blinds/double-roller-blinds.jpg";
import showroomRollerBlinds from "@/assets/roller-blinds/showroom-roller-blinds.jpg";
import linenSheers from "@/assets/linen-sheers.jpeg";
import shuttersBedroom from "@/assets/shutters-bedroom.jpg";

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
        className={`overflow-hidden pt-16 md:pt-24 pb-4 ${className}`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start ${imagePosition === "left" ? "" : ""}`}>
            {imagePosition === "left" && (
              <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                {caption && (
                  <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground tracking-wide">{caption}</p>
                  </div>
                )}
              </motion.div>
            )}
            <div className="flex flex-col justify-center py-8 lg:py-16">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                {caption && (
                  <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground tracking-wide">{caption}</p>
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

// Trust badge component
const TrustBadge = ({ icon: Icon, text }: { icon: React.ElementType; text: string }) => (
  <div className="flex items-center gap-2 text-primary-foreground/80">
    <Icon className="w-4 h-4" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

// Video card for carousel
const VideoCard = ({ title, youtubeId }: { title: string; youtubeId: string }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-3">
      <div className="relative aspect-video rounded-sm overflow-hidden bg-muted">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
            title={title}
            className="w-full h-full"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        ) : (
          <button onClick={() => setPlaying(true)} className="w-full h-full relative group cursor-pointer">
            <img
              src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-7 h-7 text-primary fill-primary ml-1" />
              </div>
            </div>
          </button>
        )}
      </div>
      <p className="text-sm text-muted-foreground mt-3 font-medium">{title}</p>
    </div>
  );
};

// Video carousel
const VideoCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const videos = [
    { title: "Harry & Tash from THE BLOCK visit the Tiptop Blinds Clayton showroom", youtubeId: "xbcvNk9WPOQ" },
    { title: "Nicole from Liberty Interiors Sources Window Furnishings", youtubeId: "incQLIN5aJ0" },
    { title: "Showroom Tour", youtubeId: "42ivD3AquwE" },
    { title: "Product Showcase", youtubeId: "KyPvW4nXtWo" },
    { title: "Customer Experience", youtubeId: "qi4THVYcVJg" },
  ];

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -mx-3">
          {videos.map((video) => (
            <VideoCard key={video.youtubeId} {...video} />
          ))}
        </div>
      </div>
      <button
        onClick={scrollPrev}
        className="absolute left-0 top-1/3 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-background shadow-lg border border-border flex items-center justify-center hover:bg-muted transition-colors z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-0 top-1/3 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full bg-background shadow-lg border border-border flex items-center justify-center hover:bg-muted transition-colors z-10"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

// Showroom gallery item
const GalleryItem = ({ image, caption }: { image: string; caption: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.05, 1]);

  return (
    <motion.div
      ref={ref}
      className="group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative overflow-hidden rounded-sm aspect-[4/5] mb-4">
        <motion.img src={image} alt="" className="w-full h-full object-cover" style={{ scale }} />
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{caption}</p>
    </motion.div>
  );
};

const BlockoutRollerBlindsPage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const galleryItems = [
    {
      image: linenSheers,
      caption: "Behind the front desk, an angled S-fold sheer curtain in Zepel's Allusion Snow cascades beautifully along the wall. Made from a linen-blend fabric, this bestseller showcases a natural, organic aesthetic with understated sophistication.",
    },
    {
      image: foldingArmAwnings,
      caption: "Our folding arm awnings — Shan, Kumo, Piuma, Klip, and Feng — featuring fully enclosed cassettes and open designs with aluminium pelmets. Fully motorised and shown at full scale (5m wide × 2m projection).",
    },
    {
      image: shuttersBedroom,
      caption: "Plantation shutters in timber and faux wood (PVC), perfect for wet areas. Shown in classic white, Dulux-matched colours, black, and dove gray. A full window of timber bifold shutters with wide blades delivers a stunning \"wow\" effect.",
    },
    {
      image: showroomRollerBlinds,
      caption: "The fabric library for sheer curtains showcases hundreds of fabrics in a range of shades, textures, and transparency levels. Featuring heading styles like S-fold, wave-fold, pinch pleat, pencil pleat, and more.",
    },
    {
      image: rollerBlindsDisplay,
      caption: "Almost every new home in Melbourne features roller blinds, and at Tiptop Blinds they become a true design feature. Our showroom displays fabrics in a variety of colours, textures, transparency levels, and styles.",
    },
    {
      image: nineMetreSheer,
      caption: "A spectacular sheer curtain spanning nine metres wall-to-wall and ceiling-to-floor in the contemporary S-fold. Fully motorised, it showcases ultimate luxury and demonstrates how large-scale sheer curtains can elevate any interior.",
    },
    {
      image: blockoutRollerBlinds,
      caption: "Double curtains displayed in a recessed pelmet, with both tracks fully hidden for a seamless finish. A sheer curtain is installed in a recessed ceiling track, creating a completely flush, minimalist aesthetic.",
    },
    {
      image: skylightBlinds,
      caption: "Skylight blinds showcase both motorised full blockout and translucent fabrics in a zip-screen style. These full-scale displays demonstrate how skylight solutions control light, reduce glare, and maintain comfort.",
    },
    {
      image: doubleRollerBlinds,
      caption: "Our double roller blinds are ideal for entry-level window treatments, providing both daytime privacy and night-time blockout. Featured in Linensque blockout and Classic Cool sunscreen fabrics with our flagship wrapped base rail.",
    },
  ];

  return (
    <Layout>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-end pb-20 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: heroScale }}
        >
          <img src={showroomHero} alt="Tiptop Blinds Clayton Showroom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
        </motion.div>

        <motion.div className="container relative z-10 mx-auto px-6 lg:px-8" style={{ opacity: heroOpacity }}>
          <div className="max-w-3xl">
            <motion.h1
              className="heading-display text-primary-foreground mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Visit Our Clayton Showroom.
            </motion.h1>

            <motion.div
              className="bg-black/40 backdrop-blur-sm rounded-sm px-6 py-4 mb-8 max-w-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <div className="flex items-start gap-3 mb-2">
                <Clock className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <div className="text-primary-foreground/90 text-sm">
                  <p className="font-medium">Mon–Fri 9am–5pm</p>
                  <p>Sunday 10am–1pm</p>
                </div>
              </div>
              <div className="flex items-start gap-3 mb-2">
                <MapPin className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <p className="text-primary-foreground/90 text-sm">46-50 Buckland Street, Clayton 3168</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <a href="tel:0395444999" className="text-primary-foreground/90 text-sm hover:text-accent transition-colors">9544 4999</a>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
            >
              <Button asChild variant="brass" size="xl">
                <Link to="/showroom">
                  Book a Showroom Visit
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/contact">
                  Free Measure & Quote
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

      {/* ── FEATURED VIDEO ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">As Seen on The Block</span>
            <h2 className="heading-subsection text-foreground">Harry & Tash Visit Our Clayton Showroom</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-sm overflow-hidden bg-muted">
              <iframe
                src="https://www.youtube.com/embed/xbcvNk9WPOQ"
                title="Harry & Tash visit the Tiptop Blinds Clayton showroom"
                className="w-full h-full"
                allow="encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOCK 1: SHOWROOM VISIT ── */}
      <AnimatedSection
        imageUrl={showroomRollerBlinds}
        imagePosition="right"
        className="bg-background"
        caption="Clayton Showroom • Inspiration Centre"
      >
        <span className="label-uppercase block mb-4">Your Visit Starts Here</span>
        <h2 className="heading-section text-foreground mb-6">
          See, Touch & Operate Every Product at Full Scale
        </h2>
        <p className="body-text text-muted-foreground mb-4">
          If you're building, renovating, updating your window furnishings or planning outdoor shade solutions, a visit to the Tiptop Blinds Clayton showroom is the ideal place to start. Located at the front of our factory, our purpose-built inspiration centre lets you see and operate full-size displays of sheer and blockout roller blinds, double roller blinds, curtains and sheers, plantation shutters, motorised systems, outdoor awnings, Zip-style pergola blinds and retractable roof systems — all in one space.
        </p>
        <p className="body-text text-muted-foreground mb-4">
          Instead of choosing from small swatches, you'll experience how fabrics fall, how blinds glide, how motors operate, and how colours, textures and hardware finishes look at scale in real settings.
        </p>
        <p className="body-text text-muted-foreground mb-4">
          We offer a complimentary 1-hour design consultation with an experienced specialist, providing tailored advice on layering curtains with blinds, balancing privacy and natural light, selecting bedroom blockout options, choosing the right sunscreen openness, and integrating hard-wired or battery motorisation. For alfresco areas and exterior windows, we assess sun direction, wind exposure and usability to recommend the most effective awnings, pergola blinds or retractable roofing systems for year-round comfort.
        </p>
        <p className="body-text text-muted-foreground mb-8">
          Bring your floor plans, photos, videos and flooring or joinery samples so we can deliver cohesive, design-led recommendations tailored to your home — giving you clarity and confidence before you invest.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild variant="premium">
            <Link to="/showroom">Visit Clayton Showroom <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
          <Button asChild variant="premiumOutline">
            <Link to="/contact">Book a Free Measure & Quote <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* ── BLOCK 2: INTERIOR DESIGNERS ── */}
      <AnimatedSection
        imageUrl={nineMetreSheer}
        imagePosition="left"
        className="bg-secondary"
        caption="Interior Design • Professional Sourcing"
      >
        <span className="label-uppercase block mb-4">For Design Professionals</span>
        <h2 className="heading-section text-foreground mb-6">
          A Sourcing Destination for Interior Designers
        </h2>
        <p className="body-text text-muted-foreground mb-4">
          The Tiptop Blinds Clayton showroom is a professional sourcing space for interior designers — visit independently or with clients to select the right window furnishings for any project. Designed as an inspiration and specification centre, it lets designers move beyond small swatches and plan complete window furnishing schedules in one location.
        </p>
        <p className="body-text text-muted-foreground mb-4">
          Bring floor plans, finish schedules, joinery samples, flooring selections and concept boards. Working with our consultants, you can browse hundreds of fabric books, hardware finishes and motorisation options, and explore full-size displays of roller blinds, curtains, sheers, plantation shutters and outdoor shade systems — making it easy to specify products that suit the design intent, budget and function.
        </p>
        <p className="body-text text-muted-foreground mb-4">
          Clients can also be involved, reviewing trends, technologies and options. Whether they need superior room darkening, toddler-friendly sleep solutions, or shading for north- and west-facing windows, every consideration can be assessed and addressed onsite.
        </p>
        <p className="body-text text-muted-foreground mb-8">
          For interior designers sourcing for residential projects, the Clayton showroom offers clarity, expertise and a streamlined path from concept to specification.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild variant="premium">
            <Link to="/contact">Upload Your Plans <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
          <Button asChild variant="premiumOutline">
            <Link to="/showroom">Visit Clayton Showroom <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* ── NICOLE VIDEO ── */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="label-uppercase block mb-3">Designer Spotlight</span>
            <h2 className="heading-subsection text-foreground">Nicole from Liberty Interiors Sources Window Furnishings at Our Showroom</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-sm overflow-hidden bg-muted">
              <iframe
                src="https://www.youtube.com/embed/incQLIN5aJ0"
                title="Nicole from Liberty Interiors"
                className="w-full h-full"
                allow="encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEO CAROUSEL ── */}
      <section className="section-padding-sm bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="label-uppercase block mb-3">See Our Showroom</span>
            <h2 className="heading-subsection text-foreground">Showroom Videos</h2>
          </div>
          <VideoCarousel />
        </div>
      </section>

      {/* ── SHOWROOM GALLERY ── */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="label-uppercase block mb-3">Explore the Showroom</span>
            <h2 className="heading-section text-foreground mb-4">What You'll Find Inside</h2>
            <p className="body-text text-muted-foreground max-w-2xl mx-auto">
              From full-size curtain displays to motorised awnings, every product is shown at scale so you can see exactly how it will look and work in your home.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {galleryItems.map((item, index) => (
              <GalleryItem key={index} image={item.image} caption={item.caption} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOCK: HARDWARE & BRACKETS ── */}
      <AnimatedSection
        imageUrl={rollerBlindsDisplay}
        imagePosition="right"
        className="bg-secondary"
        caption="Hardware • Brackets & Fittings"
      >
        <span className="label-uppercase block mb-4">Precision Engineering</span>
        <h2 className="heading-section text-foreground mb-6">
          See Every Bracket & Fitting Up Close
        </h2>
        <p className="body-text text-muted-foreground mb-8">
          At Tiptop Blinds, we showcase a full range of hardware and brackets for single or double roller blinds. Whether installing in the window reveal, on the face or architrave, or using specially designed dual brackets, customers can see exactly how each option works, ensuring a precise, tailored fit for any window.
        </p>
        <Button asChild variant="premium">
          <Link to="/contact">Get Expert Advice <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── FACTORY BLOCK ── */}
      <AnimatedSection
        imageUrl={blockoutRollerBlinds}
        imagePosition="left"
        className="bg-background"
        caption="Clayton Factory • Since 1956"
      >
        <span className="label-uppercase block mb-4">Made Right Here</span>
        <h2 className="heading-section text-foreground mb-6">
          See Where Your Blinds Are Made
        </h2>
        <p className="body-text text-muted-foreground mb-8">
          Located directly in front of the Clayton factory, the Tiptop Blinds showroom showcases window furnishings and outdoor shade solutions crafted by our skilled team, manufacturing quality products since 1956. Customers are encouraged to visit, say hello, and see firsthand where their blinds, curtains, shutters, and awnings are expertly made by our dedicated staff.
        </p>
        <Button asChild variant="premium">
          <Link to="/showroom">Plan Your Visit <ArrowRight className="w-4 h-4 ml-2" /></Link>
        </Button>
      </AnimatedSection>

      {/* ── TOM & SARAH-JANE VIDEO ── */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="label-uppercase block mb-3">As Seen on The Block</span>
            <h2 className="heading-subsection text-foreground">Tom and Sarah-Jane from The Block Visit Tiptop Blinds</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-sm overflow-hidden bg-muted">
              <iframe
                src="https://www.youtube.com/embed/_iU3XFo_-PA"
                title="Tom and Sarah-Jane from The Block Visit Tiptop Blinds"
                className="w-full h-full"
                allow="encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="heading-section mb-4">Ready to Visit?</h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Book a free consultation and experience the full range of blinds, curtains, shutters and awnings at our Clayton showroom.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="brass" size="xl">
                <Link to="/showroom">
                  Book Your Showroom Visit
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/contact">
                  Free Measure & Quote
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default BlockoutRollerBlindsPage;
