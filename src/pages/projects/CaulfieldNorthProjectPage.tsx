import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCollage, { CollageImage } from "@/components/projects/ProjectImageCollage";

const IMG = "/projects/caulfield-north";
const HERO = `${IMG}/hero.jpg`;

const cohesiveImage: CollageImage[] = [
  { src: `${IMG}/cn-003.jpg`, alt: "Caulfield North — wall-to-wall S-fold sheers along the north-facing living zones", orientation: "landscape" },
];

const facadeBedroomGrid: CollageImage[] = [
  { src: `${IMG}/cn-021.jpg`, alt: "Caulfield North — façade guest bedroom with double curtain system", orientation: "landscape" },
  { src: `${IMG}/cn-017.jpg`, alt: "Caulfield North — front first-floor master suite double curtains", orientation: "landscape" },
];

const masterPuddledImage: CollageImage[] = [
  { src: `${IMG}/cn-016.jpg`, alt: "Caulfield North — master suite with puddled blockout curtains for hotel-like darkness", orientation: "landscape" },
];

const robeCurvedImage: CollageImage[] = [
  { src: `${IMG}/cn-010.jpg`, alt: "Caulfield North — walk-in robe with curved curtain tracks flowing around joinery", orientation: "landscape" },
];

const robeGrid: CollageImage[] = [
  { src: `${IMG}/cn-011.jpg`, alt: "Caulfield North — walk-in robe makeup station with elegant curved tracks", orientation: "landscape" },
  { src: `${IMG}/cn-012.jpg`, alt: "Caulfield North — curtains flowing behind built-in bench seat in robe", orientation: "landscape" },
];

const voidImage1: CollageImage[] = [
  { src: `${IMG}/cn-003.jpg`, alt: "Caulfield North — six-metre void wrapped in S-fold sheer curtains", orientation: "landscape" },
];

const voidImage2: CollageImage[] = [
  { src: `${IMG}/cn-018.jpg`, alt: "Caulfield North — motorised roller blinds on highlight windows above the void", orientation: "landscape" },
];

const casualGrid: CollageImage[] = [
  { src: `${IMG}/cn-004.jpg`, alt: "Caulfield North — casual living zone with wall-to-wall sheers", orientation: "landscape" },
  { src: `${IMG}/cn-005.jpg`, alt: "Caulfield North — informal dining area with floor-to-ceiling sheer curtains", orientation: "landscape" },
  { src: `${IMG}/cn-007.jpg`, alt: "Caulfield North — steel-framed glazing softened by linen sheers", orientation: "landscape" },
  { src: `${IMG}/cn-008.jpg`, alt: "Caulfield North — north-facing boundary with continuous sheer treatment", orientation: "landscape" },
];

const bathroomGrid: CollageImage[] = [
  { src: `${IMG}/cn-015.jpg`, alt: "Caulfield North — children's bathroom with PVC plantation shutters", orientation: "landscape" },
  { src: `${IMG}/cn-013.jpg`, alt: "Caulfield North — master ensuite with light-filtering roller blind", orientation: "landscape" },
];

const staircaseGrid: CollageImage[] = [
  { src: `${IMG}/cn-019.jpg`, alt: "Caulfield North — statement white-painted timber plantation shutters along the staircase", orientation: "landscape" },
  { src: `${IMG}/cn-020.jpg`, alt: "Caulfield North — staircase shutters filtering light and improving outlook", orientation: "landscape" },
];

const detailsGrid: CollageImage[] = [
  { src: `${IMG}/cn-014.jpg`, alt: "Caulfield North — white roller blinds to high-level windows for discreet light control", orientation: "landscape" },
  { src: `${IMG}/cn-009.jpg`, alt: "Caulfield North — home office nook with seamless integrated window furnishings", orientation: "landscape" },
];

const resultImage: CollageImage[] = [
  { src: `${IMG}/cn-008.jpg`, alt: "Caulfield North — refined window furnishings completing the architectural vision", orientation: "landscape" },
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

const Callout = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="my-8 md:my-12 mx-auto max-w-[800px] border-l-2 border-primary pl-6 py-2"
  >
    <p className="text-body italic text-foreground">{children}</p>
  </motion.div>
);

const CaulfieldNorthProjectPage = () => {
  useEffect(() => {
    document.title = "Caulfield North Residence | Tom Coroneos Architectural Home | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Caulfield North Residence — a striking contemporary home by Tom Coroneos featuring soaring voids wrapped in sheers, double curtain bedrooms, curved walk-in robe tracks, and statement staircase plantation shutters by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Caulfield North Residence | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "A contemporary Tom Coroneos-designed home in Caulfield North with tailored window furnishings by Tiptop Blinds.");
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img
          src={HERO}
          alt="Caulfield North Residence — contemporary home by Tom Coroneos with Tiptop Blinds window furnishings"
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
              <span className="label-uppercase block mb-4 text-white/80">Residential Project · Caulfield North VIC</span>
              <h1 className="heading-display text-white">Caulfield North Residence</h1>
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
            <SectionHeading>Architectural Living, Elevated with Tailored Window Furnishings</SectionHeading>
            <Body>
              {`Set within the leafy streets of Caulfield North, this striking contemporary home—designed by Tom Coroneos and built by Shoalhaven Construction—is a masterclass in maximising space, light, and architectural beauty on a narrow site.

Defined by soaring voids, steel-framed glazing, soft curves, and herringbone timber flooring, the home embraces natural light at every opportunity. With expansive, wall-to-wall and floor-to-ceiling glass across both levels, the brief for Tiptop Blinds was clear: enhance the architecture while delivering precise control over light, privacy, and comfort.`}
            </Body>
          </div>
        </div>
      </section>

      {/* Section 1 — Cohesive Vision */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Cohesive Vision of Light & Privacy</SectionHeading>
          </div>
          <ProjectImageCollage images={cohesiveImage} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              {`Throughout the home, a refined palette of S-fold sheer curtains in a soft, light grey tone creates a consistent, elegant backdrop. Finished with an 80mm folded hem and hovering just 10mm above the floor, these sheers introduce a sense of softness while maintaining clean architectural lines.

Recessed pelmets have been carefully integrated into the ceilings, allowing curtains to disappear seamlessly when open—ensuring the focus remains on the home's striking geometry and glazing.`}
            </Body>
          </div>
          <Callout>Wall-to-wall S-fold sheers along the north-facing living zones, filtering light beautifully all day.</Callout>
        </div>
      </section>

      {/* Section 2 — Double Curtains */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Double Curtains for Bedrooms: Beauty Meets Performance</SectionHeading>
          </div>
          <ProjectImageCollage images={facadeBedroomGrid} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              {`To the front façade, both the ground floor guest bedroom and first floor master suite required a solution that balanced street-facing exposure with comfort and privacy.

A double curtain system was installed:

• A blockout-lined curtain positioned closest to the window for superior room darkening
• A sheer curtain on a separate track in front for daytime privacy and softness`}
            </Body>
          </div>
          <Callout>Double curtains to the façade bedrooms—daytime privacy, nighttime blackout perfection.</Callout>
          <ProjectImageCollage images={masterPuddledImage} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              In the master suite, the brief went even further—achieving an exceptionally dark sleeping environment. Curtains were generously puddled onto the carpet, eliminating light gaps and enhancing the sense of luxury.
            </Body>
          </div>
          <Callout>Puddled blockout curtains in the master suite for a truly dark, hotel-like sleep.</Callout>
          <ProjectImageCollage images={robeCurvedImage} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              This treatment continues into the walk-in robe and makeup station, where curved tracks allow the curtains to flow effortlessly around the joinery and behind the bench seat—maintaining both function and elegance.
            </Body>
          </div>
          <Callout>Curved tracks in the walk-in robe, letting curtains flow seamlessly around joinery.</Callout>
          <ProjectImageCollage images={robeGrid} />
        </div>
      </section>

      {/* Section 3 — Statement Void */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>The Statement Void: Sheers at Scale</SectionHeading>
            <Body>
              {`At the heart of the home, a dramatic six-metre void over the formal living and dining zone demanded a solution that could match its scale.

Tiptop Blinds installed S-fold sheer curtains within recessed pelmets, wrapping the space in softness while preserving the openness and grandeur. The sheer fabric filters natural light beautifully, preventing glare while maintaining the visual connection between levels.`}
            </Body>
          </div>
          <Callout>Seven-metre void wrapped in sheer elegance, softening light without losing scale.</Callout>
          <ProjectImageCollage images={voidImage1} />
          <div className="max-w-[800px] mx-auto text-center mt-12 mb-12">
            <Body>
              Above, motorised roller blinds were fitted to highlight windows, allowing effortless control of light at the touch of a button—particularly important in such a tall, light-filled space.
            </Body>
          </div>
          <ProjectImageCollage images={voidImage2} />
        </div>
      </section>

      {/* Section 4 — Casual Living */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Casual Living Zones: Seamless Continuity</SectionHeading>
            <Body>
              {`Steel-framed doors and windows subtly divide the formal and informal zones, maintaining connection while defining each space.

Along the north-facing boundary, wall-to-wall, floor-to-ceiling sheer curtains continue through the casual living and dining areas. The result is a unified, flowing aesthetic that softens the architecture while enhancing thermal comfort and privacy.`}
            </Body>
          </div>
          <ProjectImageCollage images={casualGrid} />
        </div>
      </section>

      {/* Section 5 — Bathrooms */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Bathrooms & Wet Areas: Practical Elegance</SectionHeading>
            <Body>
              {`In the children's bathrooms, PVC plantation shutters were selected for their durability and moisture resistance. These provide:

• Instant privacy
• Adjustable light control
• A timeless, structured look

In the master ensuite, a light-filtering roller blind offers a softer solution—allowing natural light to enter while maintaining complete privacy.`}
            </Body>
          </div>
          <ProjectImageCollage images={bathroomGrid} />
        </div>
      </section>

      {/* Section 6 — Kids' Bedrooms */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <SectionHeading>Kids' Bedrooms: Consistency in Luxury</SectionHeading>
            <Body>
              {`The children's bedrooms mirror the refined detailing of the master suite, with double curtains installed to:

• Deliver excellent room darkening
• Maintain a cohesive, high-end aesthetic

Curtains are designed to fall gently behind integrated desk seating, blending seamlessly with the custom joinery and enhancing the overall sense of calm and order.`}
            </Body>
          </div>
        </div>
      </section>

      {/* Section 7 — Staircase */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Staircase Feature: Plantation Shutters as a Design Statement</SectionHeading>
            <Body>
              {`One of the standout features of the project is the installation of four large, white-painted timber plantation shutters along the staircase.

These shutters:

• Elevate the architectural experience as you move through the home
• Filter natural light beautifully
• Obscure neighbouring rooftops, improving outlook and privacy

They act as both a functional solution and a sculptural design element, adding depth and rhythm to the stairwell.`}
            </Body>
          </div>
          <Callout>Statement plantation shutters on the staircase, transforming light, privacy, and outlook in one move.</Callout>
          <ProjectImageCollage images={staircaseGrid} />
        </div>
      </section>

      {/* Section 8 — Thoughtful Details */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Thoughtful Details, Elevated Living</SectionHeading>
            <Body>
              {`Additional touches throughout the home include:

• White roller blinds to high-level windows, including the home office nook, for discreet light control
• Seamless integration of all systems within architectural recesses
• A consistent language of softness, precision, and understated luxury`}
            </Body>
          </div>
          <ProjectImageCollage images={detailsGrid} />
        </div>
      </section>

      {/* Section 9 — Result */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>The Result</SectionHeading>
            <Body>
              {`This Caulfield North residence is a perfect example of how considered window furnishings can elevate architecture—enhancing light, improving comfort, and completing the vision of a home.

Every detail has been carefully resolved to ensure the window treatments feel like a natural extension of the design—refined, functional, and effortlessly beautiful.`}
            </Body>
          </div>
          <ProjectImageCollage images={resultImage} />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Inspired by this project?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Visit our Clayton showroom to explore fabrics, finishes, and tailored solutions for your own home.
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

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": "Caulfield North Residence",
        "description": "A striking contemporary home in Caulfield North VIC by Tom Coroneos with soaring voids wrapped in sheers, double curtain bedrooms, curved walk-in robe tracks, and statement staircase plantation shutters by Tiptop Blinds.",
        "image": HERO,
        "url": "https://tiptopblinds.com.au/projects/caulfield-north",
        "author": { "@type": "Organization", "name": "Tiptop Blinds" },
        "contentLocation": {
          "@type": "Place",
          "name": "Caulfield North",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Caulfield North",
            "addressRegion": "VIC",
            "addressCountry": "AU"
          }
        }
      }) }} />
    </Layout>
  );
};

export default CaulfieldNorthProjectPage;
