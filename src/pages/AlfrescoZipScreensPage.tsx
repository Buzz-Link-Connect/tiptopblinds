import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Clock, Award, Shield, Sun, Ruler, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { getFeaturedTestimonials } from "@/data/testimonials";

// Images
import pergolaBlindImg from "@/assets/alfresco-zip-screens/pergola-blinds.jpg";
import commercialHospitalityImg from "@/assets/alfresco-zip-screens/commercial-hospitality.png";
import ziptrakImg from "@/assets/alfresco-zip-screens/ziptrak-blinds.jpg";
import elevateSpaceImg from "@/assets/alfresco-zip-screens/elevate-space.jpg";
import commercialAppImg from "@/assets/alfresco-zip-screens/commercial-application.jpg";
import romanPleatedImg from "@/assets/alfresco-zip-screens/roman-pleated-patio.jpg";
import zipscreenAwning from "@/assets/awnings/zipscreen-awning.jpg";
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
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                {caption && (
                  <div className="hidden lg:block absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <p className="text-white/90 text-sm font-light tracking-wide">{caption}</p>
                  </div>
                )}
              </motion.div>
            )}
            <div className="px-6 lg:px-0 flex flex-col justify-center pt-16 md:pt-24 pb-4">
              {children}
            </div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt="" className="w-full h-full object-cover" style={{ scale }} />
                {caption && (
                  <div className="hidden lg:block absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <p className="text-white/90 text-sm font-light tracking-wide">{caption}</p>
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

// Dual image section
const DualImageSection = ({
  image1,
  image2,
  children,
  className = "",
}: {
  image1: string;
  image2: string;
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <motion.section
      ref={ref}
      className={`section-padding overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4]" style={{ y: y1 }}>
              <img loading="lazy" decoding="async" src={image1} alt="" className="w-full h-full object-cover" />
            </motion.div>
          </div>
          <div className="lg:col-span-4">
            <motion.div className="relative overflow-hidden rounded-sm aspect-[3/4] mt-0 lg:mt-24" style={{ y: y2 }}>
              <img loading="lazy" decoding="async" src={image2} alt="" className="w-full h-full object-cover" />
            </motion.div>
          </div>
          <div className="lg:col-span-3 flex flex-col justify-center">
            {children}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const alfrescoJsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" }, { "@type": "ListItem", "position": 2, "name": "Outdoor", "item": "https://tiptopblinds.com.au/products" }, { "@type": "ListItem", "position": 3, "name": "Alfresco Zip Screens", "item": "https://tiptopblinds.com.au/products/outdoor/alfresco-zip-screens" }] }, { "@type": "Product", "name": "Alfresco Zip Screens Melbourne", "description": "Premium alfresco zip screen blinds for outdoor entertaining areas. Wind-rated and custom installed across Melbourne.", "brand": { "@type": "Brand", "name": "Tip Top Blinds" }, "offers": { "@type": "AggregateOffer", "priceCurrency": "AUD", "lowPrice": "1200", "highPrice": "5000" }, "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "150", "bestRating": "5" } }] };

const AlfrescoZipScreensPage = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();
  const featuredTestimonials = getFeaturedTestimonials("awnings");

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Alfresco zip screens for Melbourne patios & outdoor areas. Wind-rated, UV protection. Custom made. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Alfresco Zip Screens Melbourne | Outdoor Blinds | Tip Top Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Alfresco zip screens for Melbourne patios & outdoor areas. Wind-rated, UV protection. Custom made. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products/outdoor/alfresco-zip-screens");
    return () => {
    };
  }, []);

  useEffect(() => {
    const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(alfrescoJsonLd); s.id = "alfresco-jsonld"; document.head.appendChild(s);
    return () => { document.getElementById("alfresco-jsonld")?.remove(); };
  }, []);

  return (
    <Layout>
      {/* SEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Are ziptrak blinds expensive?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ziptrak, e-zip and Zipscreen blinds start at approximately $1,000 for a blind that is 2000mm wide by 2100mm drop. The price rises if you require a larger blind, add motorisation, choose a clear PVC fabric or add a cassette to enclose the fabric roll.",
                },
              },
              {
                "@type": "Question",
                name: "Are ziptrak blinds good?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ziptrak, Zipscreen and e-zip pergola and alfresco awnings are an outstanding product that adds practical luxury to outdoor patios, pergolas and balconies with existing structures that can be enclosed to shield the space from the elements.",
                },
              },
              {
                "@type": "Question",
                name: "How much do ziptrak blinds cost?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A standard mesh fabric, manually operated Zipscreen blind with no pelmet box at approximately 2000mm width and 2400 drop will cost approximately $1,200. Prices vary by size, operation method, fabric and hood type.",
                },
              },
              {
                "@type": "Question",
                name: "How to install ziptrak blinds?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Zipscreen and Ziptrak blinds require installation of the blind, side channels and pelmet. Motorised versions require an electrician. Tiptop Blinds offers complimentary measure, quote and installation on all outdoor shade products.",
                },
              },
              {
                "@type": "Question",
                name: "What fabrics are available for zip screens?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Zip screens are available in mesh fabric providing 95% UV blockout, clear PVC for rain protection, and a range of colours and transparencies. A mesh fabric with 90% openness is also available for superior visibility.",
                },
              },
              {
                "@type": "Question",
                name: "What is the maximum size for zip screens?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Standard zip screens are available in up to 5.8m width. For wider openings, the Zipscreen Extreme system accommodates up to 7m width and 4m height.",
                },
              },
            ],
          }),
        }}
      />

      {/* ── HERO ── */}
      <section className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }}>
          <img loading="eager" fetchPriority="high" decoding="async" src={zipscreenAwning} alt="Alfresco zip screens Melbourne" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        <motion.div className="relative z-10 text-center">
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase" initial={{ opacity: 0, letterSpacing: "0.35em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Alfresco Zip Screens
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Consult</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Zip Screens Stylish Alfresco Blinds */}
      <AnimatedSection imageUrl={pergolaBlindImg} imagePosition="left" caption="Residential zip screen installation — Melbourne">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Channel-Guided System</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Zip screens — stylish <span className="italic font-extralight">alfresco blinds</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Zip screens provide a track or channel guided system that locks pergola blinds in place as they glide up and down the channels. This tensioned patio blind can be operated manually or fully motorised, creating robust, weather-resistant patio walls for superior protection from sun, rain and wind.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          With strong and secure fastening in a minimalist frame, zip screens are hidden from view in a fully enclosed powder-coated cassette when not in use. Our range of mesh fabric provides 95% UV blockout without compromising external visibility. Available in up to 5.8m width, or ask about the Zipscreen Extreme system for openings up to 7m wide.
        </p>
        <ul className="space-y-3 mb-8">
          {["Track or channel guided system", "Manual or fully motorised operation", "95% UV blockout mesh fabric", "Up to 5.8m width (7m with Extreme system)", "Powder-coated cassette concealment"].map((item) => (
            <li key={item} className="flex items-start gap-3 text-muted-foreground">
              <Check className="h-4 w-4 text-primary mt-1 shrink-0" />
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </AnimatedSection>

      {/* Elevating Outdoor Space with Pergola Blinds */}
      <AnimatedSection imageUrl={elevateSpaceImg} imagePosition="right" caption="Contemporary zip screen — outdoor entertaining">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Pergola Blinds</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Elevating your outdoor space with <span className="italic font-extralight">pergola blinds</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Transform your pergola into a functional and inviting space with high-quality pergola blinds, perfect for Melbourne's ever-changing weather conditions. Designed with durability in mind, these blinds are crafted in our Clayton factory from premium materials offering long-lasting performance while enhancing the aesthetics of your space.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Beyond weather protection, pergola blinds create privacy and intimacy, making them ideal for outdoor dining, lounging, or hosting events. Available in a variety of colours, styles, and options — including manual and motorised systems — they seamlessly complement any décor.
        </p>
      </AnimatedSection>

      {/* West-Facing Windows */}
      <AnimatedSection
        imageUrl={commercialAppImg}
        imagePosition="left"
        overlayText
      >
        <div className="max-w-xl py-16 md:py-24">
          <p className="text-white/60 text-sm tracking-[0.25em] uppercase mb-4 font-light">External Window Covering</p>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
            Shading your <span className="italic font-extralight">west-facing windows</span>
          </h2>
          <p className="text-white/80 leading-relaxed mb-6">
            The sophisticated range of zip screens manufactured by Tiptop Blinds ensures full integration with your existing or proposed façade design. Using the latest hardware and componentry, we offer external zip screens fixed to your windows and fully compatible with your façade details.
          </p>
          <p className="text-white/80 leading-relaxed mb-8">
            Rectangular powder-coated boxes conceal the latest external shades in your window recess or eaves, ensuring they are seamlessly tucked away when not in use. For a full architectural solution, recessed pelmets are available where space and design permits.
          </p>
          <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
            <Link to="/contact">Get Expert Advice <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* Ziptrak Blinds */}
      <DualImageSection image1={ziptrakImg} image2={commercialHospitalityImg}>
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Ziptrak System</p>
        <h3 className="text-2xl md:text-3xl font-light text-primary mb-4 leading-tight">
          Ziptrak <span className="italic font-extralight">Blinds</span>
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
          Ziptrak blinds are the perfect solution for Melbourne's unpredictable weather. Whether you need to shield your alfresco area, pergola, patio, or balcony, Ziptrak outdoor blinds provide reliable protection year-round. Available in full blockout, light filtering mesh with 5% or 10% openness, and clear PVC options.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
          The design allows the blinds to retract fully into a pelmet or semi-enclosed flushing, offering a neat and modern look. For larger openings, Ziptrak's removable or fixed post provides additional support.
        </p>
      </DualImageSection>

      {/* Commercial & Hospitality */}
      <AnimatedSection imageUrl={romanPleatedImg} imagePosition="right" caption="Roman pleated patio awning installation">
        <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Hospitality & Commercial</p>
        <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
          Pergola blinds for Melbourne's <span className="italic font-extralight">hospitality spaces</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Pergola blinds are a must-have for Melbourne's cafés, restaurants, rooftop bars and hospitality venues. They transform outdoor spaces into stylish, functional, and weatherproof areas that enhance customer comfort year-round. Crafted from durable materials like PVC, mesh, and acrylic fabrics, they're built to last with minimal maintenance.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Customisable with options like zip screens, Ziptrak, or e-zip systems, manual crank mechanisms, or motorised operation — they ensure seamless functionality for any venue. By enclosing outdoor dining areas, they increase seating capacity while maintaining a welcoming ambiance.
        </p>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {[
            { icon: Shield, label: "Weather Resistant" },
            { icon: Sun, label: "95% UV Blockout" },
            { icon: Ruler, label: "Up to 7m Width" },
            { icon: Award, label: "5 Year Warranty" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <item.icon className="h-5 w-5 text-primary/60" />
              <span className="text-sm text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Roman Pleated Patio Awning */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Patio Roof Systems</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-6 leading-tight">
            Cover your pergola with our <span className="italic font-extralight">Roman pleated patio awning</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Melbourne homeowners are increasingly enhancing their outdoor spaces with patio awnings. Our Roman pleated patio roof systems offer a sleek, waterproof solution that seamlessly integrates with existing pergolas. These innovative roof blinds extend to provide shade and retract fully when not in use.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Available in both manual and motorised options, patio awnings are perfect for alfresco dining, barbecues, or outdoor entertaining. They provide excellent insulation, keeping spaces cooler in summer while allowing maximum brightness during winter.
          </p>
          <Button asChild size="lg">
            <Link to="/contact">
              Get a Free Measure & Quote <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="bg-muted/30">
        <div className="text-center mb-12">
          <p className="text-primary/50 text-sm tracking-[0.25em] uppercase mb-4 font-light">Client Experiences</p>
          <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
            What our clients <span className="italic font-extralight">say</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTestimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <HelpCircle className="h-5 w-5 text-primary/60" />
              <p className="text-primary/50 text-sm tracking-[0.25em] uppercase font-light">Expert Guidance</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-light text-primary leading-tight">
              Frequently Asked <span className="italic font-extralight">Questions</span>
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left">Are ziptrak blinds expensive?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Ziptrak, e-zip and Zipscreen blinds start at approximately $1,000 for a blind that is 2000mm wide by 2100mm drop. The price rises if you require a larger blind, add motorisation, choose a clear PVC fabric or add a cassette to enclose the fabric roll and protect it from the elements. While one Zipscreen is not expensive, people often require more than one alfresco blind to enclose a large patio space.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">Are ziptrak blinds good?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Ziptrak, Zipscreen and e-zip pergola and alfresco awnings are an outstanding product that adds practical luxury to outdoor patios, pergolas and balconies with existing structures that can be enclosed to shield the space from the elements. They add luxury at an affordable price point.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">How much do ziptrak blinds cost?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Prices depend on size, method of operation, fabric and hood type. A standard mesh fabric, manually operated Zipscreen blind with no pelmet box at approximately 2000mm width and 2400mm drop will cost approximately $1,200. Contact us for a personalised quote.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">How are ziptrak blinds installed?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Zipscreen and Ziptrak blinds require installation of the blind, side channels and pelmet that encloses the fabric roll. Motorised versions require an electrician to connect them to power. Tiptop Blinds offers complimentary measure, quote and installation on all outdoor shade products.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">What fabrics are available for zip screens?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Zip screens are available in mesh fabric providing 95% UV blockout, clear PVC for superior wind and rain protection, and a range of colours and transparencies. A mesh fabric with 90% openness is also available for those wanting superior visibility through their pergola blinds.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left">What is the maximum size for zip screens?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Standard zip screens are available in up to 5.8m width. For wider openings, the Zipscreen Extreme system accommodates up to 7m width and 4m height, suitable for most alfresco and commercial spaces.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0">
          <img loading="lazy" decoding="async" src={showroomHeroBanner} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6">
            Transform your <span className="italic font-extralight">outdoor space</span>
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Visit our Clayton showroom to experience our full range of alfresco zip screens, or book a complimentary in-home consultation with our outdoor living specialists.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" onClick={openCalendly}>Visit Showroom</Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              <Link to="/contact">Book Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <p className="mt-8 text-sm text-white/70">
            Also see our channel-guided{" "}
            <Link to="/products/outdoor/zipscreens" className="underline underline-offset-4 hover:text-white">
              Zipscreen Blinds Melbourne
            </Link>{" "}
            range — wind-rated up to 100 km/h.
          </p>
        </div>
      </section>
      <CalendlyDialog />
    </Layout>
  );
};

export default AlfrescoZipScreensPage;
