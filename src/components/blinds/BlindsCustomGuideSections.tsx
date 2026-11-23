import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import MelbourneSEOSection from "@/components/MelbourneSEOSection";
import { CATEGORY_EDITORIAL } from "@/data/categorySeo";
import blockoutRoller from "@/assets/roller-blinds/blockout-roller-blinds-new.jpg";
import factoryFloor from "@/assets/showroom/factory-floor.jpg";

// Sections moved word for word from the retired /custom-blinds-melbourne page
// (now a 301 to /products/blinds). Only content /products/blinds did not cover.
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

const BlindsCustomGuideSections = () => (
  <>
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

      {/* ── FACTORY / TRUST (image feature) ── */}
      <FeatureRow imageUrl={factoryFloor} caption="Our Clayton Factory • Melbourne" imagePosition="left" className="bg-secondary/40">
        <span className="label-uppercase block mb-4">Factory-Direct, Family-Owned</span>
        <h2 className="heading-section text-foreground mb-6">Made Locally in Clayton for 70+ Years</h2>
        <p className="text-body mb-6">
          Because we own the whole process — from our fabric library to our workroom to your installation — there is no markup from a third-party supplier. That is how we deliver premium, made-to-measure
          blinds at factory-direct prices.
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Star className="w-4 h-4 fill-primary text-primary" />
          <span><a href="https://share.google/nThiDm4lLxlinNIVT" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">4.3 Google rating (262 reviews)</a> · 15,000+ happy customers · Free measure &amp; quote</span>
        </div>
      </FeatureRow>

      {/* ── SEO / AI SEARCH SECTION ── */}
      <MelbourneSEOSection
        keyword="Custom Blinds Melbourne"
        heading="Custom Blinds Melbourne — Cost, Lead Times & What to Expect"
        pagePath="/products/blinds"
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
            { feature: "Warranty & support", tiptop: "Local warranty, family-owned 70+ years", generic: "Generic returns policy" },
            { feature: "Price", tiptop: "Factory-direct, no middleman markup", generic: "Cheap upfront, replace sooner" },
          ],
        }}
        faqs={[
          ...(CATEGORY_EDITORIAL["blinds"]?.faq ?? []),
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
  </>
);

export default BlindsCustomGuideSections;
