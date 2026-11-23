import { Link } from "@/lib/router-compat";
import { ArrowRight, Check, Ruler, Factory, Wrench, Star, Home, CalendarCheck, FileText } from "lucide-react";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import MelbourneSEOSection from "@/components/MelbourneSEOSection";

// Real site imagery only — no stock photos
import heroDesktop from "@/assets/hero-living-room.jpg";
import heroMobile from "@/assets/hero-mobile.jpg";
import blockoutRoller from "@/assets/roller-blinds/blockout-roller-blinds-new.jpg";
import sheerCurtains from "@/assets/products/sheer-curtains.jpg";
import shuttersBedroom from "@/assets/shutters-bedroom.jpg";
import romanBlinds from "@/assets/products/roman-blinds.jpg";
import factoryFloor from "@/assets/showroom/factory-floor.jpg";
import showroomDisplay from "@/assets/showroom/roller-blinds-display.jpg";

const MELBOURNE_SUBURBS = ["Hawthorn", "Kew", "Brighton", "Toorak", "Glen Waverley", "Mount Eliza", "Caulfield", "Malvern", "Camberwell", "Balwyn", "Hampton", "Sandringham", "Mentone", "Beaumaris", "Cheltenham", "Bentleigh", "Mordialloc", "Highett"];

const customBlindsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
        { "@type": "ListItem", position: 2, name: "Custom Blinds Melbourne", item: "https://tiptopblinds.com.au/custom-blinds-melbourne" },
      ],
    },
    {
      "@type": "Product",
      name: "Custom Blinds Melbourne",
      alternateName: ["Custom Made Blinds Melbourne", "Made to Measure Blinds Melbourne", "Custom Window Blinds"],
      description:
        "Custom-made blinds in Melbourne — roller, blockout, sheer, roman, venetian and shutters. Measured, manufactured in our Clayton factory and professionally installed across metropolitan Melbourne at factory-direct prices.",
      brand: { "@type": "Brand", name: "Tiptop Blinds" },
      category: "Window Furnishings",
      image: "https://tiptopblinds.com.au/og-image.jpg",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "AUD",
        lowPrice: "150",
        highPrice: "1200",
        offerCount: "8",
        availability: "https://schema.org/InStock",
        areaServed: MELBOURNE_SUBURBS.map((name) => ({ "@type": "City", name })),
      },
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.3", reviewCount: "150", bestRating: "5" },
    },
    {
      "@type": "LocalBusiness",
      name: "Tiptop Blinds — Custom Blinds Melbourne",
      image: "https://tiptopblinds.com.au/og-image.jpg",
      url: "https://tiptopblinds.com.au/custom-blinds-melbourne",
      telephone: "+61395444999",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "46–50 Buckland Street",
        addressLocality: "Clayton",
        addressRegion: "VIC",
        postalCode: "3168",
        addressCountry: "AU",
      },
      areaServed: MELBOURNE_SUBURBS.map((name) => ({ "@type": "City", name })),
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.3", reviewCount: "150" },
    },
  ],
};

// Animated content + image section
const FeatureRow = ({
  imageUrl,
  caption,
  imagePosition = "right",
  className = "",
  children,
}: {
  imageUrl: string;
  caption: string;
  imagePosition?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const image = (
    <motion.div className="relative overflow-hidden rounded-none lg:rounded-sm aspect-[4/3] lg:aspect-[3/4]" style={{ y }}>
      <motion.img src={imageUrl} alt={caption} className="w-full h-full object-cover" style={{ scale }} loading="lazy" />
      <div className="hidden lg:block absolute bottom-4 left-4 bg-background/90 backdrop-blur-xs px-4 py-2 rounded-sm">
        <p className="text-xs text-muted-foreground">{caption}</p>
      </div>
    </motion.div>
  );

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
          {imagePosition === "left" && image}
          <div className="px-6 lg:px-0">{children}</div>
          {imagePosition === "right" && image}
        </div>
      </div>
    </motion.section>
  );
};

const PRICE_GUIDE = [
  { item: "Roller blind (standard window)", range: "$150 – $350" },
  { item: "Blockout roller blind (bedroom)", range: "$200 – $450" },
  { item: "Roman blind (made-to-measure)", range: "$300 – $600" },
  { item: "Plantation shutters (per window)", range: "$350 – $900" },
  { item: "Motorised blind (per window)", range: "$400 – $1,200" },
  { item: "Whole-home fit-out (avg. 3-bed)", range: "$2,400 – $6,000" },
];

const PRODUCT_RANGE = [
  { name: "Roller Blinds", img: blockoutRoller, to: "/products/blinds/roller-blinds", blurb: "Blockout, sunscreen, light-filtering & motorised." },
  { name: "Sheer Curtains", img: sheerCurtains, to: "/products/curtains/sheer-curtains", blurb: "Soft light, privacy and an elegant finish." },
  { name: "Roman Blinds", img: romanBlinds, to: "/products/curtains/roman-blinds", blurb: "Tailored folds in premium designer fabrics." },
  { name: "Plantation Shutters", img: shuttersBedroom, to: "/products/shutters", blurb: "Timeless, durable and made to measure." },
];

const CONSULT_PATHS = [
  { icon: Home, title: "Visit Our Showroom", blurb: "See and feel the fabrics at our Clayton showroom.", to: "/showroom", cta: "Plan a Visit" },
  { icon: CalendarCheck, title: "Free Home Measure", blurb: "We come to you to measure and advise — no obligation.", to: "/contact", cta: "Book a Home Visit" },
  { icon: FileText, title: "Quote From Plans", blurb: "Building or renovating? Send your plans for a quote.", to: "/contact", cta: "Get a Quote" },
];

const CustomBlindsMelbournePage = () => {
  useEffect(() => {
    const pageTitle = "Custom Blinds Melbourne | Cost & Buying Guide | Tiptop";
    const pageDesc = "Custom blinds Melbourne cost & buying guide — pricing, custom vs off-the-shelf & lead times. 65+ years, ★4.3, factory-direct. Free measure & quote.";
    const pageUrl = "https://tiptopblinds.com.au/custom-blinds-melbourne";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", pageDesc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", pageDesc);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", pageUrl);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);
    return () => {
      if (ogUrl) ogUrl.setAttribute("content", "https://tiptopblinds.com.au");
    };
  }, []);


  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(customBlindsJsonLd);
    script.id = "custom-blinds-jsonld";
    document.head.appendChild(script);
    return () => {
      document.getElementById("custom-blinds-jsonld")?.remove();
    };
  }, []);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <Layout>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: [0.25, 0.1, 0.25, 1] }} style={{ scale: heroScale }}>
          <img loading="eager" decoding="async" src={heroDesktop} alt="Custom blinds in a modern Melbourne living room" className="hidden md:block w-full h-full object-cover object-center" fetchPriority="high" />
          <img loading="eager" decoding="async" src={heroMobile} alt="Custom blinds in a modern Melbourne home" className="block md:hidden w-full h-full object-cover object-center" fetchPriority="high" />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>

        <motion.div className="relative z-10 text-center px-6" style={{ opacity: heroOpacity }}>
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase"
            initial={{ opacity: 0, letterSpacing: "0.35em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Custom Blinds Melbourne
          </motion.h1>
          <motion.p
            className="mt-6 text-white/90 text-sm md:text-base tracking-wide max-w-xl mx-auto"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          >
            Made-to-measure window furnishings. Measured, manufactured in our Clayton factory and professionally installed — at factory-direct prices.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease: "easeOut" }} className="mt-8">
            <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
              <Link to="/contact">Book a Free Measure &amp; Quote</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── INTRO ── */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl text-center">
          <span className="label-uppercase block mb-4">65+ Years • Family-Owned • Factory-Direct</span>
          <h2 className="heading-section text-foreground mb-6">Window Coverings Made to Fit Your Home — Not the Other Way Around</h2>
          <p className="text-body mb-4">
            Off-the-shelf blinds come in fixed sizes, so they rarely fit Melbourne homes properly. Gaps let light leak in, and the finish looks cheap. Custom blinds, including <Link to="/products/blinds/roller-blinds" className="underline">roller blinds</Link>, are built to the exact size of every
            window, so they sit flush, block light the way you want, and last for years.
          </p>
          <p className="text-body">
            We have made window furnishings in our Clayton factory for over 65 years. Because we measure, make and install everything ourselves, you skip the middleman and pay factory-direct prices.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section-padding bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-3">Simple, Stress-Free Process</span>
            <h2 className="heading-subsection text-foreground">How Custom Blinds Are Made</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Ruler, title: "1. We Measure", blurb: "We measure every window in your home for a flawless fit — no guesswork." },
              { icon: Factory, title: "2. We Make", blurb: "Your blinds are built to size in our Clayton factory from your chosen fabrics." },
              { icon: Wrench, title: "3. We Install", blurb: "Our team fits everything professionally so it works perfectly from day one." },
            ].map((step) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto w-14 h-14 rounded-full bg-background border border-border flex items-center justify-center mb-5">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-medium mb-2">{step.title}</h3>
                <p className="text-body">{step.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CUSTOM (image feature) ── */}
      <FeatureRow imageUrl={blockoutRoller} caption="Custom Blockout Roller Blinds • Melbourne Project" imagePosition="right">
        <span className="label-uppercase block mb-4">Built to Last</span>
        <h2 className="heading-section text-foreground mb-6">Why Custom Beats Off-the-Shelf</h2>
        <ul className="space-y-3 mb-8">
          {[
            "Perfect fit — no light gaps, no rattling, no compromise.",
            "Premium fabrics and finishes you won't find in big-box stores.",
            "Motorisation, double rollers and child-safe options built in.",
            "Made and backed locally, with warranties that actually mean something.",
          ].map((t) => (
            <li key={t} className="flex gap-3 text-body">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <Button asChild variant="premium">
          <Link to="/contact">
            Book a Free Measure &amp; Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </FeatureRow>

      {/* ── PRICE GUIDE ── */}
      <section className="section-padding bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-10">
            <span className="label-uppercase block mb-3">Indicative Pricing</span>
            <h2 className="heading-subsection text-foreground mb-4">How Much Do Custom Blinds Cost in Melbourne?</h2>
            <p className="text-body">
              Every home is different, so the only accurate price is a free measure and quote. As a guide, here is what Melbourne homeowners typically invest in custom, professionally installed window
              furnishings.
            </p>
          </div>
          <div className="overflow-hidden border border-border rounded bg-background">
            <table className="w-full text-left">
              <thead className="bg-secondary">
                <tr>
                  <th className="p-4 font-medium text-sm uppercase tracking-wider">Window Furnishing</th>
                  <th className="p-4 font-medium text-sm uppercase tracking-wider text-primary text-right">Typical Range (AUD)</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_GUIDE.map((row) => (
                  <tr key={row.item} className="border-t border-border">
                    <td className="p-4 text-body">{row.item}</td>
                    <td className="p-4 text-body text-right font-medium">{row.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            Prices are indicative only and vary with size, fabric, control type and installation. Get an exact figure with a free, no-obligation quote.
          </p>
        </div>
      </section>

      {/* ── PRODUCT RANGE ── */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-3">Made to Measure</span>
            <h2 className="heading-subsection text-foreground">Our Custom Range</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_RANGE.map((p) => (
              <Link key={p.name} to={p.to} className="group block">
                <div className="relative overflow-hidden rounded-sm aspect-[3/4] mb-4">
                  <img src={p.img} alt={`Custom ${p.name} in Melbourne`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]" loading="lazy" />
                </div>
                <h3 className="text-lg font-medium mb-1 group-hover:text-primary transition-colors">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FACTORY / TRUST (image feature) ── */}
      <FeatureRow imageUrl={factoryFloor} caption="Our Clayton Factory • Melbourne" imagePosition="left" className="bg-secondary/40">
        <span className="label-uppercase block mb-4">Factory-Direct, Family-Owned</span>
        <h2 className="heading-section text-foreground mb-6">Made Locally in Clayton for 65+ Years</h2>
        <p className="text-body mb-6">
          Because we own the whole process — from our fabric library to our workroom to your installation — there is no markup from a third-party supplier. That is how we deliver premium, made-to-measure
          blinds at factory-direct prices.
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Star className="w-4 h-4 fill-primary text-primary" />
          <span>4.3 Google rating · 1,500+ happy customers · Free measure &amp; quote</span>
        </div>
      </FeatureRow>

      {/* ── CONSULTATION PATHWAYS ── */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-3">Three Easy Ways to Start</span>
            <h2 className="heading-subsection text-foreground">Get Started With Custom Blinds</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {CONSULT_PATHS.map((path) => (
              <div key={path.title} className="bg-secondary/40 border border-border rounded p-8 text-center flex flex-col">
                <div className="mx-auto w-14 h-14 rounded-full bg-background border border-border flex items-center justify-center mb-5">
                  <path.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-medium mb-2">{path.title}</h3>
                <p className="text-body mb-6 flex-1">{path.blurb}</p>
                <Button asChild variant="outline" className="w-full">
                  <Link to={path.to}>{path.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEO / AI SEARCH SECTION ── */}
      <MelbourneSEOSection
        keyword="Custom Blinds Melbourne"
        heading="Custom Blinds Melbourne — Cost, Lead Times & What to Expect"
        pagePath="/custom-blinds-melbourne"
        tldr="Custom blinds in Melbourne typically cost $150–$450 per window, with whole-home fit-outs from around $2,400. Tip Top Blinds measures, manufactures in our Clayton factory, and installs your blinds at factory-direct prices, with a free measure and quote."
        takeaways={[
          "A single custom roller blind usually costs $150–$350; blockout bedroom blinds $200–$450.",
          "Plantation shutters run $350–$900 per window; motorised blinds $400–$1,200 per window.",
          "A typical 3-bedroom whole-home fit-out lands between $2,400 and $6,000 depending on fabrics and motorisation.",
          "Custom blinds are made to the exact size of each window, so they fit flush with no light gaps.",
          "Lead times are usually 2–4 weeks from measure to installation, depending on the fabric range.",
          "Factory-direct pricing means no middleman markup — we measure, make and install everything ourselves.",
        ]}
        comparison={{
          heading: "Custom Blinds vs Off-the-Shelf (Bunnings / IKEA / Spotlight)",
          rows: [
            { feature: "Fit", tiptop: "Made to the exact size of every window", generic: "Fixed sizes — cut down or gaps remain" },
            { feature: "Fabric choice", tiptop: "Hundreds of premium & designer fabrics", generic: "Limited stock range" },
            { feature: "Motorisation", tiptop: "Battery & hardwired options fitted", generic: "Rarely available" },
            { feature: "Measure & install", tiptop: "We measure and professionally install", generic: "DIY — you measure and fit" },
            { feature: "Warranty & support", tiptop: "Local warranty, family-owned 65+ years", generic: "Generic returns policy" },
            { feature: "Price", tiptop: "Factory-direct, no middleman markup", generic: "Cheap upfront, replace sooner" },
          ],
        }}
        faqs={[
          {
            question: "How much do custom blinds cost in Melbourne?",
            answer:
              "Most custom blinds in Melbourne cost between $150 and $450 per window, depending on size, fabric and control type. Plantation shutters and motorised blinds cost more. A typical 3-bedroom whole-home fit-out ranges from about $2,400 to $6,000. The most accurate figure comes from a free measure and quote.",
          },
          {
            question: "Are custom blinds worth it compared to off-the-shelf?",
            answer:
              "Yes. Off-the-shelf blinds come in fixed sizes, so they often leave light gaps and look ill-fitting. Custom blinds are made to the exact size of each window, use better fabrics and hardware, and are professionally installed — so they look better, work better and last far longer.",
          },
          {
            question: "How long do custom blinds take to make?",
            answer:
              "Custom blinds typically take 2–4 weeks from measure to installation. Standard fabric ranges are faster; premium or designer fabrics and motorised options can take a little longer. We confirm timing when you order.",
          },
          {
            question: "Why are custom blinds cheaper from a factory-direct maker?",
            answer:
              "Because we own the whole process — measuring, manufacturing in our Clayton factory and installing — there is no third-party supplier markup. That lets us offer premium, made-to-measure blinds at factory-direct prices.",
          },
          {
            question: "Do you install custom blinds across Melbourne?",
            answer:
              "Yes. We measure and professionally install custom blinds across metropolitan Melbourne, including Hawthorn, Kew, Brighton, Toorak, Glen Waverley, Caulfield, Malvern and surrounding suburbs.",
          },
          {
            question: "How do I get a quote for custom blinds?",
            answer:
              "You can visit our Clayton showroom, book a free in-home measure, or send through your building plans for a quote. Each option is free and no-obligation — just contact us or call (03) 9544 4999.",
          },
        ]}
      />

      {/* ── FINAL CTA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={showroomDisplay} alt="Tip Top Blinds Clayton showroom display" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="relative z-10 container mx-auto px-6 lg:px-8 py-20 lg:py-28 text-center">
          <h2 className="text-3xl lg:text-5xl font-light text-primary-foreground mb-6">Ready for Blinds That Fit Perfectly?</h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            Book a free measure and quote today. We will measure your windows, help you choose fabrics, and give you a clear factory-direct price — with no obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Book a Free Measure &amp; Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/10">
              <a href="tel:0395444999">Call (03) 9544 4999</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CustomBlindsMelbournePage;
