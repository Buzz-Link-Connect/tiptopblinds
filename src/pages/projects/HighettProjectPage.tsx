import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCollage, { CollageImage } from "@/components/projects/ProjectImageCollage";
import YouTubeEmbed from "@/components/YouTubeEmbed";

const IMG = "/projects/highett-townhouses";
const HERO = `${IMG}/highett-townhouses-8.jpg`;

const facadeImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-7.jpg`, alt: "Highett Project façade view — Highett VIC 3190", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-9.jpg`, alt: "Sheer curtains visible from the street", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-6.jpg`, alt: "Front entry detail", orientation: "portrait" },
];

const livingImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-16.jpg`, alt: "Open-plan living with S-fold sheer curtains", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-18.jpg`, alt: "Living area with black aluminium windows", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-15.jpg`, alt: "Dining area sheer curtain detail", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-12.jpg`, alt: "Kitchen with diffused natural light", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-13.jpg`, alt: "Living detail", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-10.jpg`, alt: "Joinery and curtain stack", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-17.jpg`, alt: "Living perspective", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-20.jpg`, alt: "Open-plan area overview", orientation: "portrait" },
];

const masterImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-26.jpg`, alt: "Master bedroom double curtain system", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-27.jpg`, alt: "Master suite sheer + blockout detail", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-25.jpg`, alt: "Master bedroom interior", orientation: "portrait" },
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

const HighettProjectPage = () => {
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Highett Project (Highett VIC 3190) — a boutique two-townhouse development showcasing premium S-fold sheer curtains, double curtain systems and refined window furnishings by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Highett Project VIC 3190 | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "A premium boutique townhouse development in Highett VIC 3190 featuring tailored sheer curtains, double curtain systems and refined window furnishings throughout.");
  }, []);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img loading="eager" fetchPriority="high" decoding="async"
          src={HERO}
          alt="Highett Project — boutique townhouse development in Highett VIC 3190"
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
              <span className="label-uppercase block mb-4 text-white/80">Residential Project · Highett VIC 3190</span>
              <h1 className="heading-display text-white">Highett Project</h1>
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
              A boutique development of two high-end, contemporary townhouses, this project was designed to deliver a refined, turnkey living experience. Every detail was carefully considered—from architectural finishes to interior styling—with window furnishings playing a key role in elevating both aesthetics and functionality.
            </Body>
            <Body>
              The developer, who built the homes to live in one and sell the other, invested in premium, design-led solutions throughout. The result is a cohesive, luxurious feel where each space is enhanced by thoughtful light control, privacy, and visual softness.
            </Body>
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto">
            <YouTubeEmbed
              videoId="ZLgNNIQViEY"
              title="Highett Project — Tiptop Blinds"
              className="shadow-elegant"
              aspectRatioPadding
            />
          </div>
        </div>
      </section>

      {/* A COHESIVE STREET PRESENCE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Cohesive Street Presence</SectionHeading>
            <Body>
              From the façade, a consistent and elegant look is achieved through sheer curtains visible across every window. This creates a soft, inviting exterior while maintaining privacy and allowing natural light to filter through.
            </Body>
          </div>
          <ProjectImageCollage images={facadeImages} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              In the master bedrooms of both Townhouse A and Townhouse B, a double curtain system has been installed—however, only the sheer is visible externally. The blockout lining is cleverly designed to stack back neatly behind the plaster, preserving the clean architectural lines while delivering superior room darkening when needed.
            </Body>
          </div>
        </div>
      </section>

      {/* LIVING SPACES */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Living Spaces That Feel Larger, Lighter, and More Refined</SectionHeading>
            <Body>
              The heart of each home features a stunning open-plan living and dining area, framed by a wall-to-wall S-fold sheer curtain. Designed to recess seamlessly into the joinery, the curtain stacks away effortlessly, maintaining the integrity of the space.
            </Body>
            <Body>
              Set against striking black aluminium windows, the sheer curtain softens the architecture, diffuses natural light, and provides daytime privacy—while acting as an elegant backdrop that draws you in from the moment you step through the front door. The S-fold design enhances the sense of height and width, making the space feel even more expansive.
            </Body>
          </div>
          <ProjectImageCollage images={livingImages} />
        </div>
      </section>

      {/* MASTER SUITE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Premium Comfort in the Master Suite</SectionHeading>
            <Body>
              The master bedrooms showcase a high-end double curtain solution. A sheer curtain sits at the front, with a blockout lining curtain positioned behind it, closer to the window.
            </Body>
            <Body>
              During the day, the lining disappears neatly behind the sheer, revealing the full window and maintaining a light, open feel. At night, it delivers exceptional room darkening—offering both luxury and practicality for future homeowners.
            </Body>
          </div>
          <ProjectImageCollage images={masterImages} />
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
        "name": "Highett Project",
        "description": "A boutique two-townhouse development in Highett VIC 3190 featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout.",
        "image": HERO,
        "url": "https://tiptopblinds.com.au/projects/highett",
        "author": { "@type": "Organization", "name": "Tiptop Blinds" },
        "contentLocation": {
          "@type": "Place",
          "name": "Highett",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Highett",
            "addressRegion": "VIC",
            "postalCode": "3190",
            "addressCountry": "AU"
          }
        }
      })}} />
    </Layout>
  );
};

export default HighettProjectPage;
