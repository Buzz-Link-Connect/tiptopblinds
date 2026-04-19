import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/LazyImage";

const HERO = "/projects/malvern/52A-Molesworth-118.jpg";
const IMG_121 = "/projects/malvern/52A-Molesworth-121.jpg";
const IMG_116 = "/projects/malvern/52A-Molesworth-116.jpg";
const IMG_117 = "/projects/malvern/52A-Molesworth-117.jpg";
const IMG_119 = "/projects/malvern/52A-Molesworth-119.jpg";
const IMG_120 = "/projects/malvern/52A-Molesworth-120.jpg";

const Highlight = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="my-10 md:my-12 border-l-2 border-accent pl-6 md:pl-8 py-2"
  >
    <p className="text-xl md:text-2xl font-light text-foreground tracking-tight leading-snug">
      {children}
    </p>
  </motion.div>
);

const Body = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-body text-muted-foreground leading-relaxed"
  >
    {children}
  </motion.p>
);

const FullImage = ({ src, alt }: { src: string; alt: string }) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="my-10 md:my-14"
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="w-full h-auto block"
    />
  </motion.div>
);

const PairImages = ({
  a,
  b,
  altA,
  altB,
}: {
  a: string;
  b: string;
  altA: string;
  altB: string;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="my-10 md:my-14 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4"
  >
    <img src={a} alt={altA} loading="lazy" decoding="async" className="w-full h-auto block" />
    <img src={b} alt={altB} loading="lazy" decoding="async" className="w-full h-auto block" />
  </motion.div>
);

const MalvernProjectPage = () => {
  useEffect(() => {
    document.title =
      "The Malvern Project | Edwardian Heritage Window Furnishings | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc)
      metaDesc.setAttribute(
        "content",
        "A grand double-fronted Edwardian home in Malvern VIC — timber plantation shutters, S-fold sheers, and tailored pinch-pleat curtains by Tiptop Blinds."
      );
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", "The Malvern Project | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc)
      ogDesc.setAttribute(
        "content",
        "Heritage charm meets considered renovation — explore our Edwardian Malvern project."
      );
  }, []);

  return (
    <Layout>
      {/* HERO — matches Highett */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img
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
              <span className="label-uppercase block mb-4 text-white/80">
                Residential Project · Malvern VIC
              </span>
              <h1 className="heading-display text-white">The Malvern Project</h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <Link
              to="/projects"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Link>
            <Body>
              A grand, double-fronted Edwardian set behind a lush, established garden—this home
              balances timeless street appeal with a carefully considered renovation. Tiptop
              Blinds' role was to honour the heritage façade while layering softness and function
              throughout the interiors.
            </Body>
          </div>
        </div>
      </section>

      {/* Section 1 — Plantation Shutters & Rear Living */}
      <section className="pb-12 md:pb-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <Body>
            From the street, the transformation is immediate. Timber plantation shutters frame
            the period windows, enhancing the symmetry and charm of the façade while adding
            privacy and light control to both the master bedroom and the upstairs children's
            room. It's a classic, enduring solution—perfectly in tune with the architecture.
          </Body>
          <Highlight>
            Timber plantation shutters elevate the Edwardian façade with timeless appeal.
          </Highlight>
        </div>

        <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
          <FullImage
            src={IMG_121}
            alt="Timber plantation shutters on Edwardian facade — Malvern project"
          />
        </div>

        <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
          <Body>
            At the rear, the home opens into a light-filled extension overlooking the garden.
            Here, full-width S-fold sheer curtains create a calm, continuous backdrop across the
            living and dining space. The height of the curtains was carefully set to the lowest
            ceiling point, ensuring a clean, uniform line that anchors the entire room while
            softening the natural light.
          </Body>
          <Highlight>
            Wall-to-wall S-fold sheers create a soft, seamless living backdrop.
          </Highlight>
        </div>

        <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
          <PairImages
            a={IMG_116}
            b={IMG_117}
            altA="Wall-to-wall S-fold sheer curtains in rear living extension — Malvern"
            altB="S-fold sheers across dining area overlooking garden — Malvern project"
          />
        </div>
      </section>

      {/* Section 2 — Formal Sitting Room */}
      <section className="pb-12 md:pb-20 bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl pt-12 md:pt-20">
          <span className="label-uppercase block mb-4 text-muted-foreground">
            Formal Sitting Room
          </span>
          <Body>
            In the formal sitting room—rich with Edwardian character—detail was everything.
            Decorative ceilings, timber fireplace, and traditional proportions called for a more
            refined finish. A tailored pinch-pleat sheer curtain complements the period features,
            sitting comfortably within the room's classic aesthetic.
          </Body>
          <Highlight>
            Pinch-pleat sheers add refined detail to period rooms and bedrooms.
          </Highlight>
        </div>

        <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
          <PairImages
            a={IMG_119}
            b={HERO}
            altA="Pinch-pleat sheer curtain in formal Edwardian sitting room — Malvern"
            altB="Period detailing with tailored sheer curtains — Malvern project"
          />
        </div>
      </section>

      {/* Section 3 — Daughter's Bedroom */}
      <section className="pb-12 md:pb-20">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl pt-12 md:pt-20">
          <span className="label-uppercase block mb-4 text-muted-foreground">
            Daughter's Bedroom
          </span>
          <Body>
            Upstairs, a softer, more delicate moment. In the daughter's bedroom, a pinch-pleat
            sheer drapes gently behind the bed, adding texture, warmth, and a subtle sense of
            elegance—perfectly suited to a space designed to feel calm, feminine, and complete.
          </Body>
        </div>

        <div className="container mx-auto px-6 lg:px-8 max-w-6xl">
          <FullImage
            src={IMG_120}
            alt="Pinch-pleat sheer behind bed in daughter's bedroom — Malvern project"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">Start Your Project</h2>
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
            <Button
              asChild
              variant="outline"
              size="xl"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link to="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: "The Malvern Project",
            description:
              "A grand double-fronted Edwardian home in Malvern VIC featuring timber plantation shutters, S-fold sheers, and tailored pinch-pleat curtains by Tiptop Blinds.",
            url: "https://tiptopblinds.com.au/projects/malvern",
            image: `https://tiptopblinds.com.au${HERO}`,
            contentLocation: {
              "@type": "Place",
              name: "Malvern",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Malvern",
                addressRegion: "VIC",
                addressCountry: "AU",
              },
            },
          }),
        }}
      />
    </Layout>
  );
};

export default MalvernProjectPage;
