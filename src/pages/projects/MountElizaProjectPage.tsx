import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCollage, { CollageImage } from "@/components/projects/ProjectImageCollage";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import RollerQuoteCTA from "@/components/roller/RollerQuoteCTA";

const IMG = "/projects/mount-eliza";
// A room photo with nobody in it; the earlier hero showed a person's face.
const HERO = `${IMG}/me-39-1600w.webp`;

const introImage: CollageImage[] = [
  { src: `${IMG}/me-45.jpg`, alt: "Mount Eliza — view through the home to garden and pool", orientation: "landscape" },
];

const livingFeatureImage: CollageImage[] = [
  { src: `${IMG}/me-7.jpg`, alt: "Mount Eliza — wall-to-wall S-fold sheers in the living zone", orientation: "landscape" },
];

const livingGrid1: CollageImage[] = [
  { src: `${IMG}/me-1.jpg`, alt: "Mount Eliza — living zone with sheer curtains and highlight windows", orientation: "landscape" },
  { src: `${IMG}/me-4.jpg`, alt: "Mount Eliza — sheer curtains framing dining and meals area", orientation: "landscape" },
  { src: `${IMG}/me-11.jpg`, alt: "Mount Eliza — open-plan living with sheers across glazing", orientation: "landscape" },
  { src: `${IMG}/me-14.jpg`, alt: "Mount Eliza — diffused natural light through linen sheers", orientation: "landscape" },
];

const highlightWindowImage: CollageImage[] = [
  { src: `${IMG}/me-17.jpg`, alt: "Mount Eliza — sheers below highlight windows preserving sky views", orientation: "landscape" },
];

const livingGrid2: CollageImage[] = [
  { src: `${IMG}/me-16.jpg`, alt: "Mount Eliza — soft cocooned atmosphere within highly glazed living", orientation: "landscape" },
  { src: `${IMG}/me-18.jpg`, alt: "Mount Eliza — sheer curtains layered against architectural glazing", orientation: "landscape" },
];

const masterFeatureImage: CollageImage[] = [
  { src: `${IMG}/me-20.jpg`, alt: "Mount Eliza — master suite with black tracks and white S-fold curtains", orientation: "landscape" },
];

const masterGrid: CollageImage[] = [
  { src: `${IMG}/me-21.jpg`, alt: "Mount Eliza — master suite double curtain system", orientation: "landscape" },
  { src: `${IMG}/me-24.jpg`, alt: "Mount Eliza — north-facing window with bench seat and tailored curtains", orientation: "landscape" },
  { src: `${IMG}/me-26.jpg`, alt: "Mount Eliza — west-facing master bedroom blockout-lined sheers", orientation: "landscape" },
];

const kidsGrid1: CollageImage[] = [
  { src: `${IMG}/me-39.jpg`, alt: "Mount Eliza — children's bedroom with sheers and motorised blockout rollers", orientation: "landscape" },
  { src: `${IMG}/me-37.jpg`, alt: "Mount Eliza — kids' room with layered window furnishings", orientation: "landscape" },
];

const kidsGrid2: CollageImage[] = [
  { src: `${IMG}/me-33.jpg`, alt: "Mount Eliza — children's bedroom precision detailing around joinery", orientation: "landscape" },
  { src: `${IMG}/me-29.jpg`, alt: "Mount Eliza — kids' bedroom with motorised rollers behind sheers", orientation: "landscape" },
];

const robeImage: CollageImage[] = [
  { src: `${IMG}/me-28.jpg`, alt: "Mount Eliza — walk-in robe with motorised roller blind and fabric-wrapped base rail", orientation: "landscape" },
];

const resultGrid: CollageImage[] = [
  { src: `${IMG}/me-27.jpg`, alt: "Mount Eliza — cohesive sheer and blockout combination throughout the home", orientation: "landscape" },
  { src: `${IMG}/me-35.jpg`, alt: "Mount Eliza — refined window furnishings working in harmony with the architecture", orientation: "landscape" },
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

const Body = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-body mb-6 whitespace-pre-line"
  >
    {children}
  </motion.p>
);

const VerticalShort = ({ videoId, title }: { videoId: string; title: string }) => (
  <div className="mx-auto w-full max-w-[400px]">
    <div className="relative w-full overflow-hidden rounded-sm bg-secondary/30" style={{ paddingBottom: "177.78%" }}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&playsinline=1`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  </div>
);

const MountElizaProjectPage = () => {
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Mount Eliza Project — a light-filled coastal home by Sky Architect Studio, featuring layered S-fold sheers, motorised blockout blinds, and precision detailing across every window by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Mount Eliza Project | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "A coastal Mount Eliza residence by Sky Architect Studio with layered S-fold sheers and motorised blockout blinds.");
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img loading="eager" fetchPriority="high" decoding="async"
          src={HERO}
          alt="Mount Eliza bedroom with S-fold sheer curtains and a motorised blockout roller blind"
          width={1600} height={1067}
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
              <span className="label-uppercase block mb-4 text-white/80">Residential Project · Mount Eliza VIC</span>
              <h1 className="heading-display text-white">Mount Eliza Project</h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <Link to="/projects" className="inline-flex items-center text-sm label-uppercase text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Link>
          <div className="max-w-[800px] mx-auto text-center">
            <SectionHeading>Layered Window Furnishings for a Light-Filled Coastal Home</SectionHeading>
            <Body>
              {`Located in the serene surrounds of Mount Eliza, this stunning residence by Sky Architect Studio is defined by openness, glass, and connection to the outdoors—but it's Tiptop Blinds that brings comfort, softness, and control to every space.

From the moment you step inside, your eye is drawn straight through the home to the garden and pool. The living, dining, and meals area wraps around this outdoor zone, framed by expansive glazing that floods the interiors with natural light.`}
            </Body>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6 lg:px-8">
          <ProjectImageCollage images={introImage} />
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6 lg:px-8">
          <VerticalShort videoId="ivqmEf_VEGE" title="Mount Eliza — Tiptop Blinds tour" />
        </div>
      </section>

      {/* Section 1 — Living Zone */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Living Zone: Softening a Wall of Glass</SectionHeading>
            <Body>
              {`The main living space features wall-to-wall, near floor-to-ceiling sliding doors and windows, topped with highlight windows above a recessed section of plaster.

Tiptop Blinds installed S-fold white linen sheer curtains across the entire lower span only, intentionally leaving the upper highlight windows exposed.

This means:

• Even when the sheers are closed, natural light continues to stream in from above
• The room retains a bright, open feel without glare
• The curtains create a soft, cocooned atmosphere within a highly glazed space

The result is a perfectly balanced environment—light-filled yet comfortable, open yet inviting.`}
            </Body>
          </div>
          <div className="mb-8 md:mb-12">
            <VerticalShort videoId="EQUw-0dLjLA" title="Mount Eliza — Living zone sheer curtains" />
          </div>
          <ProjectImageCollage images={livingFeatureImage} />
          <div className="mt-3 md:mt-6">
            <ProjectImageCollage images={livingGrid1} />
          </div>
          <div className="mt-3 md:mt-6">
            <ProjectImageCollage images={highlightWindowImage} />
          </div>
          <div className="mt-3 md:mt-6">
            <ProjectImageCollage images={livingGrid2} />
          </div>
          <div className="mt-12 md:mt-16">
            <VerticalShort videoId="alrjyy3oHCY" title="Mount Eliza — Living zone detail" />
          </div>
        </div>
      </section>

      {/* Section 2 — Master Bedroom */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Master Bedroom: Precision, Comfort & Luxury</SectionHeading>
            <Body>
              {`The master suite is one of the home's standout spaces, with north- and west-facing wall-to-wall glazing.

To complement the strong architectural lines, Tiptop Blinds installed:

• Black curtain tracks, seamlessly tying into the black aluminium window frames
• White S-fold curtains for a soft, elevated finish

For the main floor-to-ceiling window, a double curtain system delivers both beauty and performance:

• A blockout-lined curtain closest to the window
• A sheer curtain layered in front

When closed, the blockout curtain creates a pitch-dark environment, ideal for restful sleep, while also significantly reducing heat from the western sun.

On the north-facing window with a built-in bench seat, both curtain layers are precisely finished 10mm above the seat, achieving a crisp, tailored look.`}
            </Body>
          </div>
          <ProjectImageCollage images={masterFeatureImage} />
          <div className="mt-3 md:mt-6">
            <ProjectImageCollage images={masterGrid} />
          </div>
        </div>
      </section>

      {/* Section 3 — Children's Bedrooms */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Children's Bedrooms: Effortless Light Control</SectionHeading>
          </div>
          <ProjectImageCollage images={kidsGrid1} />
          <div className="max-w-[800px] mx-auto text-center mt-12 mb-12">
            <Body>
              {`In the kids' rooms, Tiptop Blinds introduced a practical yet refined solution:

• Sheer curtains for softness and daytime privacy
• Motorised blockout roller blinds installed behind, controlled at the touch of a button

This layered approach allows:

• Flexible light control throughout the day
• Room darkening for sleep
• A clean, uncluttered finish

Where windows sit above built-in bench seating, both the sheers and blinds are neatly stopped just above the joinery, maintaining a consistent and considered aesthetic.`}
            </Body>
          </div>
          <ProjectImageCollage images={kidsGrid2} />
          <div className="mt-12 md:mt-16">
            <VerticalShort videoId="EvOu54dkYMQ" title="Mount Eliza — Children's bedroom" />
          </div>
        </div>
      </section>

      {/* Section 4 — Walk-In Robe */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Walk-In Robe & Makeup Room: A Signature Finish</SectionHeading>
            <Body>
              In the walk-in robe and makeup space, a motorised roller blind with a fabric-wrapped base rail adds a refined, high-end detail synonymous with Tiptop Blinds. This subtle finish elevates what is often a secondary space, ensuring the same level of detail carries throughout the home.
            </Body>
          </div>
          <ProjectImageCollage images={robeImage} />
        </div>
      </section>

      {/* Section 5 — Consistency */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <SectionHeading>Consistency Across Every Window</SectionHeading>
            <Body>
              {`Across all remaining spaces, Tiptop Blinds maintained a cohesive approach:

• Wall-to-wall sheer curtains paired with blockout roller blinds
• Blinds and curtains finished just above the floor or carpet for a clean, architectural line
• Seamless integration with the home's glazing and joinery

Every decision was made to enhance the home's natural light while ensuring privacy, comfort, and usability.`}
            </Body>
          </div>
        </div>
      </section>

      {/* Section 6 — The Result */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>The Result</SectionHeading>
            <Body>
              {`This Mount Eliza home showcases how thoughtful window furnishings can transform a glass-heavy space—softening light, improving comfort, and adding a layer of quiet luxury throughout.

Rather than competing with the architecture, Tiptop Blinds' solutions work in harmony with it—refined, precise, and beautifully executed.`}
            </Body>
            <RollerQuoteCTA />
          </div>
          <ProjectImageCollage images={resultGrid} />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Love what you see?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Visit our Clayton showroom to explore fabrics, finishes, and custom solutions for your own home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/showroom">
                Visit Our Showroom
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": "Mount Eliza Project",
        "description": "A light-filled coastal home by Sky Architect Studio in Mount Eliza VIC, featuring layered S-fold sheers, motorised blockout blinds, and precision detailing across every window by Tiptop Blinds.",
        "image": HERO,
        "url": "https://tiptopblinds.com.au/projects/mount-eliza",
        "author": { "@type": "Organization", "name": "Tiptop Blinds" },
        "contentLocation": {
          "@type": "Place",
          "name": "Mount Eliza",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Mount Eliza",
            "addressRegion": "VIC",
            "addressCountry": "AU"
          }
        }
      }) }} />
    </Layout>
  );
};

export default MountElizaProjectPage;
