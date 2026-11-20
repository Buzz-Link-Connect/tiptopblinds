import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, Sun, Droplets, DollarSign, ShieldCheck, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";

import heroImg from "@/assets/venetian-blinds/venetian-blinds-quality-blinds.jpg?responsive";
import ResponsiveImage from "@/components/ResponsiveImage";
import timberImg from "@/assets/venetian-blinds/timber-venetian-comparison.jpg";
import aluminiumImg from "@/assets/venetian-blinds/aluminium-venetian-comparison.jpg";
import pvcImg from "@/assets/venetian-blinds/pvc-venetian-comparison.jpg";

const AnimatedSection = ({
  children,
  className = "",
  imageUrl,
  imagePosition = "right",
  caption,
}: {
  children: React.ReactNode;
  className?: string;
  imageUrl?: string;
  imagePosition?: "left" | "right";
  caption?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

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
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={caption || "Venetian blinds Melbourne"} className="w-full h-full object-cover" style={{ scale }} loading="lazy" width={1200} height={1504} />
                {caption && (
                  <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
                    <p className="text-xs text-muted-foreground">{caption}</p>
                  </div>
                )}
              </motion.div>
            )}
            <div className="px-6 lg:px-0">{children}</div>
            {imagePosition === "right" && (
              <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
                <motion.img src={imageUrl} alt={caption || "Venetian blinds Melbourne"} className="w-full h-full object-cover" style={{ scale }} loading="lazy" width={1200} height={1504} />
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

const materials = [
  {
    name: "Timber Venetian Blinds",
    image: timberImg,
    tagline: "Warmth & natural character",
    best: "Living rooms, bedrooms, studies",
    price: "$$$ – Premium",
    pros: [
      "Warm, natural grain that suits period and contemporary Melbourne homes",
      "Excellent light control and privacy with wide 50mm slats",
      "Natural insulation — helps keep rooms warmer in winter",
      "Lightweight compared to their size, easy to raise and tilt",
    ],
    cons: [
      "Not suited to steamy bathrooms or wet areas — can warp over time",
      "Higher upfront cost than aluminium or PVC",
    ],
  },
  {
    name: "Aluminium Venetian Blinds",
    image: aluminiumImg,
    tagline: "Slim, durable & budget-friendly",
    best: "Kitchens, offices, high-traffic rooms",
    price: "$ – Value",
    pros: [
      "Most affordable venetian option — great for whole-home fit-outs",
      "Slim 25mm slats give a crisp, modern look with a clear view out",
      "Rust-resistant and easy to wipe clean",
      "Cope well with heat and direct Melbourne sun without fading",
    ],
    cons: [
      "Thinner slats can rattle in a breeze near open windows",
      "Less insulating and warm underfoot than timber",
    ],
  },
  {
    name: "PVC (Faux Wood) Venetian Blinds",
    image: pvcImg,
    tagline: "The look of timber, built for moisture",
    best: "Bathrooms, laundries, kitchens",
    price: "$$ – Mid-range",
    pros: [
      "Fully moisture-resistant — ideal for bathrooms and wet areas",
      "Mimics the look of painted timber at a lower price point",
      "Won't warp, crack or fade in humidity or steam",
      "Simple to clean with a damp cloth",
    ],
    cons: [
      "Heavier than timber, so less practical for very wide windows",
      "Fewer natural wood-grain finishes than real timber",
    ],
  },
];

const faqs = [
  {
    q: "Which venetian blinds are best for the Melbourne climate?",
    a: "Melbourne's mix of cold winters, hot dry summers and coastal humidity means the right material depends on the room. Timber venetians add warmth and insulation to living areas and bedrooms. Aluminium handles direct sun and heat without fading, making it ideal for north-facing kitchens and offices. PVC faux-wood is the go-to for bathrooms, laundries and any space exposed to steam or moisture.",
  },
  {
    q: "Are timber venetian blinds worth the extra cost?",
    a: "For living rooms, bedrooms and studies, timber venetians deliver a warmth and natural grain that aluminium and PVC can't quite match, plus better natural insulation. If budget is the priority or the room gets wet, aluminium or PVC give you the venetian look for less.",
  },
  {
    q: "How much do venetian blinds cost in Melbourne?",
    a: "As a guide, aluminium venetians are the most affordable, PVC faux-wood sits in the mid-range, and real timber venetians are the premium option. Final pricing depends on window size, slat width and whether you choose corded or motorised operation. We provide a free, no-obligation measure and quote so you know the exact cost before committing.",
  },
  {
    q: "Can venetian blinds be motorised?",
    a: "Yes. All three materials can be fitted with motorisation for cordless, remote or smart-home control — a popular choice for large or hard-to-reach windows and for child-safe homes.",
  },
  {
    q: "Do you install venetian blinds across Melbourne?",
    a: "Yes. Tip Top Blinds custom-makes and professionally installs timber, aluminium and PVC venetian blinds across all Melbourne suburbs from our Clayton showroom, with over 65 years of experience.",
  },
];

const guideJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
        { "@type": "ListItem", position: 2, name: "Blinds", item: "https://tiptopblinds.com.au/products" },
        { "@type": "ListItem", position: 3, name: "Venetian Blinds Melbourne Guide", item: "https://tiptopblinds.com.au/products/blinds/venetian-blinds-melbourne-guide" },
      ],
    },
    {
      "@type": "Article",
      headline: "Venetian Blinds Melbourne: Timber vs Aluminium vs PVC Guide",
      description: "A side-by-side comparison of timber, aluminium and PVC venetian blinds for the Melbourne climate — durability, cost and which suits each room.",
      author: { "@type": "Organization", name: "Tiptop Blinds" },
      publisher: { "@type": "Organization", name: "Tiptop Blinds" },
      mainEntityOfPage: "https://tiptopblinds.com.au/products/blinds/venetian-blinds-melbourne-guide",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const VenetianBlindsMelbourneGuidePage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const title = "Venetian Blinds Melbourne | Custom Made | Tiptop Blinds";
    const desc = "Compare timber, aluminium & PVC venetian blinds for the Melbourne climate. Durability vs cost, best rooms & free measure and quote from Tip Top Blinds.";
    const url = "https://tiptopblinds.com.au/products/blinds/venetian-blinds-melbourne-guide";
    const set = (sel: string, attr: string, val: string) => {
      const el = document.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", desc);
    set('meta[property="og:url"]', "content", url);
    set('link[rel="canonical"]', "href", url);

    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.id = "venetian-guide-jsonld";
    s.textContent = JSON.stringify(guideJsonLd);
    document.head.appendChild(s);

    return () => {
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute("content", "https://tiptopblinds.com.au");
      document.getElementById("venetian-guide-jsonld")?.remove();
    };
  }, []);

  return (
    <Layout>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <ResponsiveImage loading="eager" fetchPriority="high" decoding="async" picture={heroImg} alt="Venetian blinds in a modern Melbourne home" wrapperClassName="block w-full h-full" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
        <motion.div className="relative z-10 text-center px-6" style={{ opacity: heroOpacity }}>
          <motion.h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.15em] uppercase max-w-4xl mx-auto" initial={{ opacity: 0, letterSpacing: "0.3em" }} animate={{ opacity: 1, letterSpacing: "0.15em" }} transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Venetian Blinds Melbourne
          </motion.h1>
          <motion.p className="text-sm md:text-base text-white/80 tracking-[0.15em] uppercase mt-4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}>
            Timber vs Aluminium vs PVC — The Complete Guide
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2 }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book Free Measure</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── INTRO ── */}
      <AnimatedSection className="bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <span className="label-uppercase block mb-4">Buyer's Guide</span>
          <h2 className="heading-section text-foreground mb-6">
            Choosing the Right <em className="italic">Venetian Blinds</em> for Your Melbourne Home
          </h2>
          <p className="text-body mb-6">
            Venetian blinds remain one of Melbourne's most popular window furnishings — timeless, practical and endlessly adjustable. With a simple tilt of the slats you can flood a room with light, soften harsh afternoon sun, or close everything down for complete privacy.
          </p>
          <p className="text-body">
            But not all venetians are the same. The material you choose — <strong>timber, aluminium or PVC</strong> — changes the look, the durability and the price. And because Melbourne swings from cold winters to hot, dry summers and humid coastal pockets, the best choice often depends on the room. This guide breaks down all three side by side so you can decide with confidence.
          </p>
        </div>
      </AnimatedSection>

      {/* ── MATERIAL BREAKDOWNS ── */}
      {materials.map((m, i) => (
        <AnimatedSection
          key={m.name}
          imageUrl={m.image}
          imagePosition={i % 2 === 0 ? "right" : "left"}
          caption={`${m.name} • Melbourne`}
          className={i % 2 === 1 ? "bg-secondary" : ""}
        >
          <span className="label-uppercase block mb-4">{m.tagline}</span>
          <h2 className="heading-section text-foreground mb-4">{m.name}</h2>
          <div className="flex flex-wrap gap-4 mb-6 text-sm">
            <span className="inline-flex items-center gap-2 text-muted-foreground"><Sun className="w-4 h-4 text-accent" /> Best for: {m.best}</span>
            <span className="inline-flex items-center gap-2 text-muted-foreground"><DollarSign className="w-4 h-4 text-accent" /> {m.price}</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 label-uppercase">Pros</h3>
              <ul className="space-y-2">
                {m.pros.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 label-uppercase">Consider</h3>
              <ul className="space-y-2">
                {m.cons.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent flex-shrink-0 mt-0.5">–</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>
      ))}

      {/* ── COMPARISON TABLE ── */}
      <AnimatedSection className="bg-secondary">
        <div className="text-center mb-10">
          <span className="label-uppercase block mb-4">At a Glance</span>
          <h2 className="heading-section text-foreground">Timber vs Aluminium vs PVC</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 pr-4 font-semibold text-foreground"> </th>
                <th className="text-left py-4 px-4 font-semibold text-foreground">Timber</th>
                <th className="text-left py-4 px-4 font-semibold text-foreground">Aluminium</th>
                <th className="text-left py-4 px-4 font-semibold text-foreground">PVC (Faux Wood)</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ["Look & feel", "Warm, natural grain", "Sleek, modern", "Painted-timber look"],
                ["Relative cost", "$$$ Premium", "$ Value", "$$ Mid-range"],
                ["Moisture resistance", "Low", "High", "Very high"],
                ["Insulation", "Excellent", "Low", "Good"],
                ["Best rooms", "Living, bedrooms", "Kitchens, offices", "Bathrooms, laundries"],
                ["Slat width", "50mm", "25mm", "50mm"],
                ["Motorisation", "Available", "Available", "Available"],
              ].map((row) => (
                <tr key={row[0]} className="border-b border-border/60">
                  <td className="py-3 pr-4 font-medium text-foreground">{row[0]}</td>
                  <td className="py-3 px-4">{row[1]}</td>
                  <td className="py-3 px-4">{row[2]}</td>
                  <td className="py-3 px-4">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* ── DURABILITY VS COST ── */}
      <AnimatedSection>
        <div className="max-w-3xl mx-auto">
          <span className="label-uppercase block mb-4 text-center">Durability vs Cost</span>
          <h2 className="heading-section text-foreground mb-6 text-center">Which Venetian Blind Gives the Best Value?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-secondary border border-border rounded-sm p-6">
              <ShieldCheck className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Longest-lasting look</h3>
              <p className="text-sm text-muted-foreground">Timber ages beautifully in dry living spaces and can last decades when kept away from moisture.</p>
            </div>
            <div className="bg-secondary border border-border rounded-sm p-6">
              <Droplets className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Toughest in wet areas</h3>
              <p className="text-sm text-muted-foreground">PVC faux-wood shrugs off steam and humidity, making it the most durable choice for bathrooms.</p>
            </div>
            <div className="bg-secondary border border-border rounded-sm p-6">
              <DollarSign className="w-6 h-6 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Best on a budget</h3>
              <p className="text-sm text-muted-foreground">Aluminium delivers a crisp, modern venetian at the lowest price — ideal for whole-home fit-outs.</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ── FAQ ── */}
      <AnimatedSection className="bg-secondary">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="label-uppercase block mb-4">Common Questions</span>
            <h2 className="heading-section text-foreground">Venetian Blinds Melbourne FAQ</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-foreground">
                  <span className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pl-8">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </AnimatedSection>

      {/* ── CTA ── */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">See & Feel the Samples in Person</h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Still deciding between timber, aluminium and PVC? Our Clayton showroom lets you compare every material and finish. Book a free in-home measure and quote across Melbourne.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/contact">
              Book Your Free Measure & Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default VenetianBlindsMelbourneGuidePage;
