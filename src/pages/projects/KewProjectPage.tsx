import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCollage, { CollageImage } from "@/components/projects/ProjectImageCollage";
import YouTubeEmbed from "@/components/YouTubeEmbed";

const IMG = "/projects/kew";
const HERO = `${IMG}/hero.jpg`;

const introGrid: CollageImage[] = [
  { src: `${IMG}/107.jpg`, alt: "Kew House — S-fold sheer curtains in living area", orientation: "landscape" },
  { src: `${IMG}/111.jpg`, alt: "Kew House — motorised sheer detail", orientation: "landscape" },
  { src: `${IMG}/112.jpg`, alt: "Kew House — poolside glazing softened with sheers", orientation: "landscape" },
  { src: `${IMG}/113.jpg`, alt: "Kew House — diffused morning light through sheer linen", orientation: "landscape" },
];

const livingGrid: CollageImage[] = [
  { src: `${IMG}/100-2.jpg`, alt: "Kew House — 6m void sheer curtains in formal sitting room", orientation: "landscape" },
  { src: `${IMG}/100.jpg`, alt: "Kew House — suspended fireplace with cascading sheers", orientation: "landscape" },
];

const alfrescoGrid: CollageImage[] = [
  { src: `${IMG}/106-1.jpg`, alt: "Kew House — view back into home from alfresco", orientation: "landscape" },
  { src: `${IMG}/104-3.jpg`, alt: "Kew House — layered sheer façade indoor-outdoor", orientation: "landscape" },
];

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="heading-section text-foreground mb-6"
  >
    {children}
  </motion.h2>
);

const SubHeading = ({ children }: { children: React.ReactNode }) => (
  <motion.h3
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-2xl md:text-3xl font-light text-foreground mb-6 tracking-tight"
  >
    {children}
  </motion.h3>
);

const Body = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-body mb-6"
  >
    {children}
  </motion.p>
);

const Callout = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="max-w-[800px] mx-auto my-8 md:my-10"
  >
    <div className="border-l-2 border-accent bg-secondary/30 px-6 py-5 md:px-8 md:py-6">
      <p className="label-uppercase text-foreground text-sm md:text-base">{children}</p>
    </div>
  </motion.div>
);

const FullImage = ({ src, alt }: { src: string; alt: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    className="bg-secondary/30 overflow-hidden rounded-sm"
  >
    <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full h-auto block" />
  </motion.div>
);

const KewProjectPage = () => {
  useEffect(() => {
    document.title = "Kew House Project | RAIA Short-Listed Residence | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Kew House — a RAIA short-listed residence by architect Bojan Simic, featuring whole-home motorised S-fold linen sheer curtains, 6-metre void installations and outdoor Zipscreen blinds by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Kew House Project | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "A bold RAIA short-listed Kew residence with motorised S-fold sheers, 6m void curtains and seamless indoor-outdoor connection.");
  }, []);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img
          src={HERO}
          alt="Kew House — RAIA short-listed residence by architect Bojan Simic"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="label-uppercase block mb-4 text-white/80">Residential Project · Kew VIC</span>
              <h1 className="heading-display text-white">Kew House</h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <SectionHeading>Kew House by Architect – A Sculptural Statement in Family Living</SectionHeading>
            <Body>
              Q House by architect Bojan Simic is a bold, design-led residence where form, light and lifestyle converge. This RAIA short-listed home unfolds across a dynamic split-level layout, centred around a striking poolside entertaining zone. Expanses of glazing, refined materiality and sculptural geometry define the home's identity—balancing intimate retreats with grand, open-plan living that celebrates volume, light and connection to the outdoors.
            </Body>
            <SubHeading>Window Furnishings by Tiptop Blinds</SubHeading>
            <Body>
              At Kew House, Tiptop Blinds curated a complete, whole-home window furnishing solution designed to enhance the architecture, soften the scale of glazing, and elevate everyday living.
            </Body>
            <Body>
              From the moment you step inside, S-fold linen sheer curtains in a soft grey palette flow seamlessly across virtually every window. These sheers were carefully selected to complement the home's minimalist material palette while introducing warmth and movement.
            </Body>
            <Body>
              The impact is most dramatic along the east-facing, poolside glazing, where towering, full-height sheer curtains soften the strong architectural lines and filter morning light beautifully. Fully motorised, these sheers retract effortlessly at the touch of a button—transforming the space from softly diffused to completely open, revealing the spectacular outdoor entertaining zone in its full glory.
            </Body>
          </div>

          <div className="mt-10">
            <FullImage src={`${IMG}/110.jpg`} alt="Kew House — east-facing poolside glazing with retractable sheers" />
          </div>

          <Callout>East-facing poolside glazing softened with light-filtering, fully retractable sheers</Callout>

          <div className="max-w-[800px] mx-auto">
            <YouTubeEmbed
              videoId="rIRdHoFX4TQ"
              title="Kew House — Tiptop Blinds"
              className="shadow-elegant"
              aspectRatioPadding
            />
          </div>

          <Callout>Motorised S-fold linen sheer curtains throughout in a soft architectural grey</Callout>

          <ProjectImageCollage images={introGrid} />
        </div>
      </section>

      {/* LIVING ZONE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Living Zone — A Vertical Statement</SectionHeading>
            <Body>
              In the main living zone, including the formal sitting room with its suspended fireplace, 6-metre-high cascading sheer curtains create a breathtaking sense of scale. These motorised void installations not only frame uninterrupted views of the pool—visible from almost every vantage point—but also become a defining architectural feature in their own right.
            </Body>
          </div>
          <ProjectImageCollage images={livingGrid} />
        </div>
      </section>

      {/* ALFRESCO */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Alfresco & Outdoor — Resort-Style Living</SectionHeading>
            <Body>
              From the outdoor alfresco entertaining area, the effect is even more striking. Looking back into the home, the full-height, wall-to-wall sheer curtains create a layered, luxurious façade—blurring the boundary between inside and out, and reinforcing the home's resort-style aesthetic. An outdoor Zipscreen blind provides the perfect awning protection for afternoon sun.
            </Body>
          </div>

          <FullImage src={`${IMG}/104-1.jpg`} alt="Kew House — full-height wall-to-wall sheer façade from alfresco" />

          <Callout>6-metre-high void sheers creating dramatic vertical scale in living zones</Callout>

          <ProjectImageCollage images={alfrescoGrid} />

          <Callout>Seamless indoor-outdoor connection with curtains visible from both inside and alfresco</Callout>

          <FullImage src={`${IMG}/105-2.jpg`} alt="Kew House — alfresco perspective with Zipscreen and sheer layering" />
        </div>
      </section>

      {/* MASTER BEDROOM */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Master Bedroom — Layered Comfort</SectionHeading>
            <Body>
              The master bedroom features motorised roller blinds with sheer curtains for both day and night privacy and light diffusion.
            </Body>
          </div>

          <FullImage src={`${IMG}/115-2.jpg`} alt="Kew House — master bedroom motorised rollers with sheers" />

          <Callout>Whole-home motorisation for effortless luxury and everyday convenience</Callout>
        </div>
      </section>

      {/* STUDY */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Study — Soft Daylight Filtering</SectionHeading>
            <Body>
              In the study, overlooking the leafy front aspect and distinctive circular architectural window, Tiptop Blinds installed Sheer roller blinds for soft daylight filtering and glare reduction.
            </Body>
          </div>

          <FullImage src={`${IMG}/108-4.jpg`} alt="Kew House — study with sheer roller blinds and circular architectural window" />
        </div>
      </section>

      {/* ALFRESCO OUTDOOR ROOM */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Alfresco Outdoor Room — Year-Round Comfort</SectionHeading>
            <Body>
              The alfresco outdoor room is further enhanced with blockout roller blinds, designed to control heat and glare while maintaining comfort when enjoying the fireplace, TV and poolside outlook—extending the usability of the space throughout the year.
            </Body>
          </div>

          <Callout>Outdoor alfresco blockout roller blinds for heat and glare control</Callout>

          <FullImage src={`${IMG}/114-2.jpg`} alt="Kew House — alfresco outdoor room with blockout roller blinds" />
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Transform Your Space
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book a complimentary in-home consultation with our design experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/contact">Book a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": "Kew House",
        "description": "A RAIA short-listed residence in Kew VIC by architect Bojan Simic, featuring whole-home motorised S-fold linen sheer curtains, 6-metre void installations and outdoor Zipscreen blinds by Tiptop Blinds.",
        "image": HERO,
        "url": "https://tiptopblinds.com.au/projects/kew",
        "author": { "@type": "Organization", "name": "Tiptop Blinds" },
        "contentLocation": {
          "@type": "Place",
          "name": "Kew",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Kew",
            "addressRegion": "VIC",
            "addressCountry": "AU"
          }
        }
      })}} />
    </Layout>
  );
};

export default KewProjectPage;
