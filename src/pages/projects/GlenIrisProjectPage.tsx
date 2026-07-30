import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const IMG = "/projects/glen-iris";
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

const GlenIrisProjectPage = () => {
  useEffect(() => {
    document.title = "Glen Iris Project | Custom Thomas Archer Home with Motorised Sheers & Roller Blinds | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "A breathtaking Thomas Archer custom home in Glen Iris featuring motorised void sheers, wall-to-wall living curtains, PVC bathroom shutters, and wrapped base rails on every roller blind by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Glen Iris Project | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "A custom Thomas Archer home in Glen Iris with motorised sheers, blockout roller blinds, and PVC plantation shutters throughout.");
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img
          src={HERO}
          alt="Glen Iris Project — custom Thomas Archer home with motorised sheers and roller blinds by Tiptop Blinds"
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
              <span className="label-uppercase block mb-4 text-white/80">Residential Project · Glen Iris VIC</span>
              <h1 className="heading-display text-white">The Glen Iris Project</h1>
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
            <Body>
              A breathtaking custom home by Thomas Archer, this residence in Glen Iris is a true statement of scale, luxury, and liveability—set on expansive land with lush gardens, a resort-style pool, and seamless alfresco entertaining.
            </Body>
          </div>

          {/* YouTube Short — vertical 9:16 */}
          <div className="mx-auto w-full max-w-[400px] my-10 md:my-12">
            <div className="relative w-full overflow-hidden rounded-sm bg-secondary/30" style={{ paddingBottom: "177.78%" }}>
              <iframe
                src="https://www.youtube.com/embed/OhHxmY60yJ4?autoplay=1&mute=1&loop=1&playlist=OhHxmY60yJ4&controls=0&modestbranding=1&playsinline=1&rel=0"
                title="Glen Iris Project — custom Thomas Archer home walkthrough"
                className="absolute inset-0 w-full h-full"
                frameBorder={0}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="max-w-[800px] mx-auto text-center">
            <Body>
              Tip Top Blinds was engaged at the earliest planning stage—before construction began—ensuring every window furnishing was considered, specified, and fully integrated into the design. This allowed for precise product selection across the home and the seamless inclusion of pre-wired motorisation where required.
            </Body>
          </div>

          {/* 2-column natural-aspect image grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-10">
            <NaturalImage src={`${IMG}/gi-206.jpg`} alt="Glen Iris — custom Thomas Archer home exterior detail" />
            <NaturalImage src={`${IMG}/gi-214.jpg`} alt="Glen Iris — landscaped grounds and pool view" />
          </div>

          {/* Square Dropbox MP4 — 1:1 */}
          <div className="mx-auto w-full max-w-[500px] my-10 md:my-12">
            <div className="relative w-full overflow-hidden rounded-sm bg-secondary/30" style={{ paddingBottom: "100%" }}>
              <video
                src={`${IMG}/ad-square.mp4`}
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — The Façade */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>The Façade</SectionHeading>
            <Body>
              At the front façade, sheer curtains create a soft, uniform aesthetic, while a plantation shutter on the sidelight window delivers effortless privacy without the need for constant adjustment.
            </Body>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <NaturalImage src={`${IMG}/gi-218.jpg`} alt="Glen Iris — front façade with sheer curtains" />
            <NaturalImage src={`${IMG}/gi-036.jpg`} alt="Glen Iris — entry plantation shutter on sidelight window" />
          </div>
        </div>
      </section>

      {/* Section 2 — Six-Metre Void */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Six-Metre Void, Perfectly Resolved</SectionHeading>
            <Body>
              Inside, the home opens to a spectacular six-metre void—an architectural showpiece featuring two tiers of windows and a cascading feature light visible from both levels. Motorised sheer curtains paired with blockout roller blinds elevate this space, delivering control, comfort, and dramatic ambience throughout the day. With the void also facing west, blockout roller blinds play a critical role in reducing heat and protecting the home's beautiful timber floors. All motorisation wiring, including Molex cabling, was roughed in during the frame stage, with Tip Top Blinds working closely alongside the builder, site supervisor, and client to ensure a seamless, efficient outcome.
            </Body>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <NaturalImage src={`${IMG}/gi-162.jpg`} alt="Glen Iris — six-metre void with motorised sheers and blockout roller blinds" />
            <NaturalImage src={`${IMG}/gi-061.jpg`} alt="Glen Iris — void interior with layered window furnishings" />
            <NaturalImage src={`${IMG}/gi-078.jpg`} alt="Glen Iris — void with cascading feature light" />
            <NaturalImage src={`${IMG}/gi-106.jpg`} alt="Glen Iris — upper-level void window detail" />
          </div>
          <Callout>A dramatic six-metre void enhanced with layered automated window furnishings</Callout>
        </div>
      </section>

      {/* Section 3 — Open-Plan Living */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Open-Plan Living, Dining & Meals</SectionHeading>
            <Body>
              The open-plan living, dining, and meals area is framed by expansive north-facing windows and sliding doors overlooking the pool and alfresco. Ceiling-to-floor, wall-to-wall sheer curtains soften the space while maintaining light and flow, with carefully considered stack-back positions to preserve indoor–outdoor functionality.
            </Body>
          </div>
          <NaturalImage src={`${IMG}/gi-118.jpg`} alt="Glen Iris — open-plan living with wall-to-wall sheer curtains" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-4">
            <NaturalImage src={`${IMG}/gi-109.jpg`} alt="Glen Iris — dining area with sheer curtains" />
            <NaturalImage src={`${IMG}/gi-114.jpg`} alt="Glen Iris — meals area framed by north-facing sheers" />
            <NaturalImage src={`${IMG}/gi-069.jpg`} alt="Glen Iris — living area indoor-outdoor flow" />
            <NaturalImage src={`${IMG}/gi-078.jpg`} alt="Glen Iris — open-plan view to alfresco and pool" />
          </div>
          <Callout>Wall-to-wall sheer curtains maximising light and indoor–outdoor flow</Callout>
        </div>
      </section>

      {/* Section 4 — Front Living & Study */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Front Living Room & Study</SectionHeading>
            <Body>
              In the front living room, a combination of sheer curtains and blockout roller blinds creates a flexible home cinema environment, while the study continues this cohesive treatment, maintaining privacy and visual consistency when viewed from the courtyard.
            </Body>
          </div>
          <NaturalImage src={`${IMG}/gi-032.jpg`} alt="Glen Iris — front living room with sheers and blockout roller blinds" />
        </div>
      </section>

      {/* Section 5 — Bathrooms */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Bathrooms: Practical Elegance</SectionHeading>
            <Body>
              All three bathrooms were finished with PVC plantation shutters—an ideal solution for wet areas—offering durability, light control, and privacy through adjustable blades.
            </Body>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <NaturalImage src={`${IMG}/gi-153.jpg`} alt="Glen Iris — bathroom PVC plantation shutters" />
            <NaturalImage src={`${IMG}/gi-044.jpg`} alt="Glen Iris — second bathroom with PVC shutters" />
          </div>
        </div>
      </section>

      {/* Section 6 — Bedrooms */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Bedrooms: Refined Comfort Throughout</SectionHeading>
            <Body>
              Upstairs, four bedrooms feature sheer curtains for softness, filtered light, and daytime privacy, paired with blockout roller blinds for room darkening and comfort. Roller blinds were also installed on highlighter windows, and throughout the entire home, all roller blinds were finished with wrapped base rails—Tip Top's signature detail that elevates a simple product into a refined design feature.
            </Body>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <NaturalImage src={`${IMG}/gi-177.jpg`} alt="Glen Iris — bedroom with sheers and blockout roller blinds" />
            <NaturalImage src={`${IMG}/gi-169.jpg`} alt="Glen Iris — second bedroom with layered window furnishings" />
            <NaturalImage src={`${IMG}/gi-146.jpg`} alt="Glen Iris — third bedroom with sheers and rollers" />
            <NaturalImage src={`${IMG}/gi-168.jpg`} alt="Glen Iris — bedroom with wrapped base rail roller blind detail" />
          </div>
          <Callout>Premium detailing throughout — wrapped base rails on every roller blind</Callout>
        </div>
      </section>

      {/* Closing Highlights */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <Body>
              Every space has been carefully considered, resulting in a home that not only looks exceptional, but performs beautifully every day.
            </Body>
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-8 text-left border-l-2 border-primary pl-6 py-4 space-y-3"
            >
              <li className="text-body">Pre-planned, pre-wired motorisation integrated seamlessly at frame stage</li>
              <li className="text-body">A dramatic six-metre void enhanced with layered automated window furnishings</li>
              <li className="text-body">Wall-to-wall sheer curtains maximising light and indoor–outdoor flow</li>
              <li className="text-body">Premium detailing throughout, including wrapped base rails on all roller blinds</li>
            </motion.ul>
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

export default GlenIrisProjectPage;
