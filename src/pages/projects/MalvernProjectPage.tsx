import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCollage, { CollageImage } from "@/components/projects/ProjectImageCollage";

const HERO = "https://www.dropbox.com/scl/fi/6lpcwhu3z7vebhhhz5rba/52A-Molesworth-118.jpg?rlkey=ln6e3xzm639q5mncwkf1uzos0&st=7f9n44a6&dl=1";

const facadeImage: CollageImage[] = [
  {
    src: "https://www.dropbox.com/scl/fi/5nkmkt8bfzli94o5qrbbb/52A-Molesworth-121.jpg?rlkey=wsjv71br76u0ognx7zesy2l5f&st=czj0v340&dl=1",
    alt: "Edwardian façade with timber plantation shutters — Malvern VIC",
    orientation: "landscape",
  },
];

const livingImages: CollageImage[] = [
  {
    src: "https://www.dropbox.com/scl/fi/j94ydnrmegflfvmwqcpct/52A-Molesworth-116.jpg?rlkey=a2nttxk90dqm5su7vy1qb8x9e&st=79ssg29h&dl=1",
    alt: "Wall-to-wall S-fold sheer curtains in the rear extension",
    orientation: "landscape",
  },
  {
    src: "https://www.dropbox.com/scl/fi/0ukqjnvukoz8jygoiow95/52A-Molesworth-117.jpg?rlkey=ow3zwlunqp54tpakt8lmllw7y&st=6bev55n1&dl=1",
    alt: "Living and dining space with diffused natural light",
    orientation: "landscape",
  },
];

const sittingRoomImages: CollageImage[] = [
  {
    src: "https://www.dropbox.com/scl/fi/yvf1dr9x8sec5mdz3tzpr/52A-Molesworth-119.jpg?rlkey=yj73m34410ulra0t91ukme2ef&st=jn044wos&dl=1",
    alt: "Formal sitting room with pinch-pleat sheer curtains",
    orientation: "landscape",
  },
  {
    src: "https://www.dropbox.com/scl/fi/6lpcwhu3z7vebhhhz5rba/52A-Molesworth-118.jpg?rlkey=ln6e3xzm639q5mncwkf1uzos0&st=4udmc9ni&dl=1",
    alt: "Period sitting room detail with Edwardian features",
    orientation: "landscape",
  },
];

const bedroomImage: CollageImage[] = [
  {
    src: "https://www.dropbox.com/scl/fi/tldybt6dyvx8xghg3npx9/52A-Molesworth-120.jpg?rlkey=hfx3jl4ua57ziykgt3cgrf00q&st=jvqdyqmk&dl=1",
    alt: "Daughter's bedroom with pinch-pleat sheer behind the bed",
    orientation: "landscape",
  },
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
    className="my-10 mx-auto max-w-[700px] border-l-2 border-primary bg-secondary/40 px-6 py-5"
  >
    <p className="text-base md:text-lg font-light italic text-foreground/90 leading-relaxed">
      {children}
    </p>
  </motion.div>
);

const MalvernProjectPage = () => {
  useEffect(() => {
    document.title = "The Malvern Project VIC | Edwardian Renovation Window Furnishings | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc)
      metaDesc.setAttribute(
        "content",
        "The Malvern Project — a grand double-fronted Edwardian home featuring timber plantation shutters, S-fold sheers, and tailored pinch-pleat curtains by Tiptop Blinds."
      );
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", "The Malvern Project | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc)
      ogDesc.setAttribute(
        "content",
        "A grand double-fronted Edwardian renovation in Malvern VIC featuring timber plantation shutters, S-fold sheers, and pinch-pleat curtains throughout."
      );
  }, []);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img
          src={HERO}
          alt="The Malvern Project — grand double-fronted Edwardian home in Malvern VIC"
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
              <span className="label-uppercase block mb-4 text-white/80">Residential Project · Malvern VIC</span>
              <h1 className="heading-display text-white">The Malvern Project</h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <Body>
              A grand, double-fronted Edwardian set behind a lush, established garden—this home balances timeless street appeal with a carefully considered renovation. Tiptop Blinds' role was to honour the heritage façade while layering softness and function throughout the interiors.
            </Body>
          </div>
        </div>
      </section>

      {/* SECTION 1 — Façade & Living */}
      <section className="pb-16 md:pb-24 bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8 pt-16 md:pt-24">
          <div className="max-w-[800px] mx-auto text-center mb-10">
            <Body>
              From the street, the transformation is immediate. Timber plantation shutters frame the period windows, enhancing the symmetry and charm of the façade while adding privacy and light control to both the master bedroom and the upstairs children's room. It's a classic, enduring solution—perfectly in tune with the architecture.
            </Body>
            <Callout>Timber plantation shutters elevate the Edwardian façade with timeless appeal.</Callout>
          </div>
          <ProjectImageCollage images={facadeImage} />
          <div className="max-w-[800px] mx-auto text-center mt-12 mb-10">
            <Body>
              At the rear, the home opens into a light-filled extension overlooking the garden. Here, full-width S-fold sheer curtains create a calm, continuous backdrop across the living and dining space. The height of the curtains was carefully set to the lowest ceiling point, ensuring a clean, uniform line that anchors the entire room while softening the natural light.
            </Body>
            <Callout>Wall-to-wall S-fold sheers create a soft, seamless living backdrop.</Callout>
          </div>
          <ProjectImageCollage images={livingImages} />
        </div>
      </section>

      {/* SECTION 2 — Formal Sitting Room */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-10">
            <SectionHeading>Formal Sitting Room</SectionHeading>
            <Body>
              In the formal sitting room—rich with Edwardian character—detail was everything. Decorative ceilings, timber fireplace, and traditional proportions called for a more refined finish. A tailored pinch-pleat sheer curtain complements the period features, sitting comfortably within the room's classic aesthetic.
            </Body>
            <Callout>Pinch-pleat sheers add refined detail to period rooms and bedrooms.</Callout>
          </div>
          <ProjectImageCollage images={sittingRoomImages} />
        </div>
      </section>

      {/* SECTION 3 — Daughter's Bedroom */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-10">
            <SectionHeading>Daughter's Bedroom</SectionHeading>
            <Body>
              Upstairs, a softer, more delicate moment. In the daughter's bedroom, a pinch-pleat sheer drapes gently behind the bed, adding texture, warmth, and a subtle sense of elegance—perfectly suited to a space designed to feel calm, feminine, and complete.
            </Body>
          </div>
          <ProjectImageCollage images={bedroomImage} />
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
        "name": "The Malvern Project",
        "description": "A grand double-fronted Edwardian home in Malvern VIC featuring timber plantation shutters, S-fold sheer curtains, and tailored pinch-pleat curtains throughout.",
        "image": HERO,
        "url": "https://tiptopblinds.com.au/projects/malvern",
        "author": { "@type": "Organization", "name": "Tiptop Blinds" },
        "contentLocation": {
          "@type": "Place",
          "name": "Malvern",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Malvern",
            "addressRegion": "VIC",
            "addressCountry": "AU"
          }
        }
      })}} />
    </Layout>
  );
};

export default MalvernProjectPage;
