import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import RollerQuoteCTA from "@/components/roller/RollerQuoteCTA";

const IMG = "/projects/glen-waverley";
const HERO = `${IMG}/hero.jpg`;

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

const NaturalImage = ({ src, alt }: { src: string; alt: string }) => (
  <motion.img
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    className="w-full h-auto rounded-sm bg-secondary/30"
  />
);

const GlenWaverleyProjectPage = () => {
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Glen Waverley Boutique Homes build featuring six-metre motorised sheer curtains, automated roller blinds, and precision Molex motorisation cabling planned from drawings by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Glen Waverley Project | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "A Boutique Homes build in Glen Waverley with fully motorised sheers and roller blinds, anchored by a six-metre void.");
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img loading="eager" fetchPriority="high" decoding="async"
          src={HERO}
          alt="Glen Waverley Project — Boutique Homes build with six-metre motorised sheer curtains by Tiptop Blinds"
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
              <span className="label-uppercase block mb-4 text-white/80">Residential Project · Glen Waverley VIC</span>
              <h1 className="heading-display text-white">Glen Waverley Project</h1>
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
            <SectionHeading>A Six-Metre Void, Perfectly Resolved</SectionHeading>
            <Body>
              Set in Glen Waverley, this Boutique Homes build was selected for its incredible sense of space—anchored by a dramatic living area with a six-metre-high ceiling and windows spanning multiple orientations. It's the kind of feature that can either feel unfinished or absolutely exceptional, depending on how it's resolved. From the very beginning, our client understood that getting the window furnishings right would define the entire space.
            </Body>
          </div>
          <Callout>Six-metre sheer curtains</Callout>

          {/* YouTube Short — vertical 9:16 */}
          <div className="mx-auto w-full max-w-[400px] my-10 md:my-12">
            <div className="relative w-full overflow-hidden rounded-sm bg-secondary/30" style={{ paddingBottom: "177.78%" }}>
              <iframe
                src="https://www.youtube.com/embed/oo8Dm7vY6y8?autoplay=1&mute=1&loop=1&playlist=oo8Dm7vY6y8&controls=0&modestbranding=1&playsinline=1&rel=0"
                title="Glen Waverley Project — six-metre void motorised sheers"
                className="absolute inset-0 w-full h-full"
                frameBorder={0}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="max-w-[800px] mx-auto text-center">
            <Body>
              TipTop Blinds was brought in at the planning stage, allowing us to quote directly from drawings and work through all the critical details before construction even began. This early involvement was essential, particularly as the project required a fully automated solution using motorised roller blinds and electric sheers throughout key areas of the home.
            </Body>
          </div>

          {/* 2-column natural-aspect image grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-10">
            <NaturalImage src={`${IMG}/gw-002.jpg`} alt="Glen Waverley — interior view of the six-metre void with motorised sheer curtains" />
            <NaturalImage src={`${IMG}/hero.jpg`} alt="Glen Waverley — feature living area with full-height motorised window furnishings" />
          </div>
        </div>
      </section>

      {/* Section 1 — Precision Planning */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Precision Planning: Molex Motorisation</SectionHeading>
            <Body>
              A major focus during this phase was the precise planning and installation of Molex motorisation cabling. Our team supplied the cables and attended site during framing and rough-in, coordinating closely with the builder's supervisor and electrician to ensure every cable was positioned exactly where it needed to be. For roller blinds, this is especially important—whether the blind is being installed within the window reveal, onto the architrave, or face-fixed above the window, the Molex cable must align perfectly with the motor position. If not, costly rewiring is often required after handover.
            </Body>
          </div>

          <NaturalImage src={`${IMG}/hero.jpg`} alt="Glen Waverley — six-metre void with precision-planned motorised window furnishings" />

          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              The same level of precision applies to motorised sheer curtains, where cable placement is just as critical but for a different reason. The motor must sit on the side that the curtain opens towards. If the curtain is designed to stack to the right, the motor and Molex cable must be positioned on the right. If it stacks to the left, everything must be aligned to the left. In the case of centre-opening sheers—where the curtains draw open from the middle towards both sides—the cable can be positioned on either side without issue. These are the small but vital decisions that ensure a seamless finish once installation takes place.
            </Body>
          </div>

          <Callout>Early-stage automation planning — from drawings to flawless installation</Callout>

          <NaturalImage src={`${IMG}/molex.jpg`} alt="Molex motorisation in-line connector used for precision cable planning" />
        </div>
      </section>

      {/* Section 2 — The Result */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <SectionHeading>The Result</SectionHeading>
            <Body>
              {`With multiple site visits throughout the build, we ensured every detail was resolved before handover. The final result includes striking six-metre drop motorised sheer curtains across three feature windows, paired with automated roller blinds to both the upper and lower sections of the void. Across the rest of the home, a refined combination of sheer curtains and electric roller blinds provides comfort, privacy, and ease of use.

The transformation is immediate and powerful. What was once a vast, open volume is now a soft, balanced, and highly functional living space—enhanced, not overwhelmed, by its scale. The before and after speaks for itself.`}
            </Body>
            <RollerQuoteCTA />
          </div>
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
          <Button asChild variant="brass" size="xl">
            <Link to="/showroom">Visit Our Showroom</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default GlenWaverleyProjectPage;
