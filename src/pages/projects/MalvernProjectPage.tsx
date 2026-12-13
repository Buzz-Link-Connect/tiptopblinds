import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCollage, { CollageImage } from "@/components/projects/ProjectImageCollage";

const IMG = "/projects/malvern";
const HERO = `${IMG}/malvern-period-home-118.jpg`;

const facadeImages: CollageImage[] = [
  { src: `${IMG}/malvern-period-home-121.jpg`, alt: "Timber plantation shutters on Edwardian façade — Malvern VIC", orientation: "landscape" },
];

const livingImages: CollageImage[] = [
  { src: `${IMG}/malvern-period-home-116.jpg`, alt: "Wall-to-wall S-fold sheer curtains in rear living extension — Malvern", orientation: "landscape" },
  { src: `${IMG}/malvern-period-home-117.jpg`, alt: "S-fold sheers across dining area overlooking garden — Malvern project", orientation: "landscape" },
];

const sittingImages: CollageImage[] = [
  { src: `${IMG}/malvern-period-home-119.jpg`, alt: "Pinch-pleat sheer curtain in formal Edwardian sitting room — Malvern", orientation: "portrait" },
  { src: `${IMG}/malvern-period-home-118.jpg`, alt: "Period detailing with tailored sheer curtains — Malvern project", orientation: "portrait" },
];

const bedroomImages: CollageImage[] = [
  { src: `${IMG}/malvern-period-home-120.jpg`, alt: "Pinch-pleat sheer behind bed in daughter's bedroom — Malvern project", orientation: "landscape" },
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

const MalvernProjectPage = () => {
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "The Malvern Project — a grand double-fronted Edwardian home in Malvern VIC featuring timber plantation shutters, S-fold sheers and tailored pinch-pleat curtains by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "The Malvern Project | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Heritage charm meets considered renovation — explore our Edwardian Malvern project featuring plantation shutters, S-fold sheers and pinch-pleat curtains.");
  }, []);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img loading="eager" fetchPriority="high" decoding="async"
          src={HERO}
          alt="The Malvern Project — Edwardian heritage home in Malvern VIC"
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
          <Link to="/projects" className="inline-flex items-center text-sm label-uppercase text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Link>
          <div className="max-w-[800px] mx-auto text-center">
            <Body>
              A grand, double-fronted Edwardian set behind a lush, established garden—this home balances timeless street appeal with a carefully considered renovation. Tiptop Blinds' role was to honour the heritage façade while layering softness and function throughout the interiors.
            </Body>
          </div>
        </div>
      </section>

      {/* HERITAGE FAÇADE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Timeless Appeal at the Façade</SectionHeading>
            <Body>
              From the street, the transformation is immediate. Timber plantation shutters frame the period windows, enhancing the symmetry and charm of the façade while adding privacy and light control to both the master bedroom and the upstairs children's room. It's a classic, enduring solution—perfectly in tune with the architecture.
            </Body>
          </div>
          <ProjectImageCollage images={facadeImages} />
        </div>
      </section>

      {/* REAR LIVING — S-FOLD SHEERS */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Soft, Seamless Living Backdrop</SectionHeading>
            <Body>
              At the rear, the home opens into a light-filled extension overlooking the garden. Here, full-width S-fold sheer curtains create a calm, continuous backdrop across the living and dining space.
            </Body>
            <Body>
              The height of the curtains was carefully set to the lowest ceiling point, ensuring a clean, uniform line that anchors the entire room while softening the natural light.
            </Body>
          </div>
          <ProjectImageCollage images={livingImages} />
        </div>
      </section>

      {/* FORMAL SITTING ROOM */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Refined Detail in the Formal Sitting Room</SectionHeading>
            <Body>
              In the formal sitting room—rich with Edwardian character—detail was everything. Decorative ceilings, timber fireplace, and traditional proportions called for a more refined finish.
            </Body>
            <Body>
              A tailored pinch-pleat sheer curtain complements the period features, sitting comfortably within the room's classic aesthetic.
            </Body>
          </div>
          <ProjectImageCollage images={sittingImages} />
        </div>
      </section>

      {/* DAUGHTER'S BEDROOM */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Calm, Feminine Bedroom</SectionHeading>
            <Body>
              Upstairs, a softer, more delicate moment. In the daughter's bedroom, a pinch-pleat sheer drapes gently behind the bed, adding texture, warmth, and a subtle sense of elegance—perfectly suited to a space designed to feel calm, feminine, and complete.
            </Body>
          </div>
          <ProjectImageCollage images={bedroomImages} />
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
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": "The Malvern Project",
        "description": "A grand double-fronted Edwardian home in Malvern VIC featuring timber plantation shutters, S-fold sheers and tailored pinch-pleat curtains by Tiptop Blinds.",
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
