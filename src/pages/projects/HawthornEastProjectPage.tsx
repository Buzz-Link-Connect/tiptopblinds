import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const IMG = "/projects/hawthorn-east";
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

const ImageGrid = ({ images }: { images: { src: string; alt: string }[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
    {images.map((img) => (
      <NaturalImage key={img.src} src={img.src} alt={img.alt} />
    ))}
  </div>
);

const HawthornEastProjectPage = () => {
  useEffect(() => {
    document.title = "Hawthorn East Project | Studio Mira Renovation with Layered Window Furnishings | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "A full-scale Studio Mira renovation in Hawthorn East featuring decorative rods with S-fold sheers, bonded pelmets, puddling linen drapery, and layered window furnishings throughout by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Hawthorn East Project | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "A Studio Mira renovation in Hawthorn East with S-fold sheers on decorative rods, bonded pelmets, and puddling linen drapery throughout.");
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img
          src={HERO}
          alt="Hawthorn East Project — Studio Mira renovation with layered window furnishings by Tiptop Blinds"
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
              <span className="label-uppercase block mb-4 text-white/80">Residential Project · Hawthorn East VIC</span>
              <h1 className="heading-display text-white">Hawthorn East Project</h1>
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
            <SectionHeading>A Layered Expression of Colour, Texture & Form</SectionHeading>
            <Body>
              {`A full-scale renovation in Hawthorn East, this remarkable home is a masterclass in cohesive design by the talented team at Studio Mira. Every room tells its own story—rich with colour, texture, and personality—yet flows seamlessly as one unified vision. Through carefully specified window furnishings, TipTop Blinds helped bring each space to life, enhancing both the architectural bones and the layered interior styling.

From the moment you enter, it's clear this is a home where detail matters.`}
            </Body>
          </div>
          <Callout>Layered design where every room feels unique yet cohesive.</Callout>
        </div>
      </section>

      {/* Section 1 — Formal Living */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Statement in the Formal Living Room</SectionHeading>
            <Body>
              {`The formal living room sets a bold tone, wrapped in hues of rust, velvet, and warm orange. Here, S-fold sheer curtains in a luxe linen 'Mocam' fabric are elevated on black decorative rods with classic ball finials.

It's a striking juxtaposition—traditional hardware paired with a clean, contemporary S-fold heading—creating a look that feels both timeless and fresh. The softness of the sheer fabric diffuses light beautifully, adding warmth and movement to an already richly layered space.`}
            </Body>
          </div>
          <ImageGrid
            images={[
              { src: `${IMG}/he-3.jpg`, alt: "Hawthorn East — formal living room with S-fold sheer curtains on black decorative rods" },
              { src: `${IMG}/he-2.jpg`, alt: "Hawthorn East — formal living detail with linen Mocam sheer fabric" },
              { src: `${IMG}/he-1.jpg`, alt: "Hawthorn East — rust and velvet living room with layered window furnishings" },
              { src: `${IMG}/he-7.jpg`, alt: "Hawthorn East — formal living room ball finial detail" },
              { src: `${IMG}/he-12.jpg`, alt: "Hawthorn East — warm orange formal living room with sheer drapery" },
            ]}
          />
          <Callout>Classic rods meet contemporary S-fold sheers for a standout look.</Callout>
        </div>
      </section>

      {/* Section 2 — Second Sitting Room */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Seamless Continuity in the Second Sitting Room</SectionHeading>
            <Body>
              {`Flowing from the formal living zone, the second sitting room shifts into a calming palette of olive greens. While the mood changes, continuity is maintained through the same window treatment—black decorative rods with ball finials and softly puddling linen sheers in an asphalt white tone.

This thoughtful repetition ties the open-plan areas together, allowing each room to express its individuality without disrupting the overall harmony of the home.`}
            </Body>
          </div>
          <ImageGrid
            images={[
              { src: `${IMG}/he-8.jpg`, alt: "Hawthorn East — olive green sitting room with puddling linen sheers" },
              { src: `${IMG}/he-10.jpg`, alt: "Hawthorn East — second sitting room with black decorative rods" },
              { src: `${IMG}/he-4.jpg`, alt: "Hawthorn East — asphalt white linen sheers in olive sitting room" },
              { src: `${IMG}/he-5.jpg`, alt: "Hawthorn East — sitting room with ball finial rod detail" },
              { src: `${IMG}/he-11.jpg`, alt: "Hawthorn East — calming olive palette with puddled linen drapery" },
            ]}
          />
        </div>
      </section>

      {/* Section 3 — Family Room */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Refined Simplicity in the Family Room</SectionHeading>
            <Body>
              {`In contrast, the family room embraces a more pared-back aesthetic. Narrow windows called for a minimalist solution, achieved with sleek roller blinds in a light-filtering fabric.

To elevate the finish, bonded pelmets were introduced—concealing hardware and delivering a clean, architectural line. The result is understated yet considered, proving that simplicity, when executed well, can feel just as luxurious.`}
            </Body>
          </div>
          <ImageGrid
            images={[
              { src: `${IMG}/he-13.jpg`, alt: "Hawthorn East — family room with sleek roller blinds and bonded pelmets" },
              { src: `${IMG}/he-14.jpg`, alt: "Hawthorn East — minimalist family room with light-filtering rollers" },
              { src: `${IMG}/he-15.jpg`, alt: "Hawthorn East — family room narrow window detail" },
              { src: `${IMG}/he-18.jpg`, alt: "Hawthorn East — bonded pelmet and roller blind architectural detail" },
              { src: `${IMG}/he-17.jpg`, alt: "Hawthorn East — pared-back family room window furnishings" },
            ]}
          />
        </div>
      </section>

      {/* Section 4 — Master Bedroom */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Master Bedroom That Defines Atmosphere</SectionHeading>
            <Body>
              {`The master bedroom is nothing short of breathtaking—a true highlight of the project. Here, Studio Mira's ability to balance traditional and contemporary elements is on full display.

Sumptuous S-fold drapery in a thick, stonewashed linen (Mokum Satori) is paired with full blockout lining, creating both visual drama and complete privacy. Generously puddling onto the carpet, the curtains introduce a sense of softness and indulgence, while the natural linen texture keeps the look grounded and modern.

It's a space designed not just to be seen, but to be felt—rich, calming, and deeply atmospheric.`}
            </Body>
          </div>
          <Callout>A master bedroom defined by soft, dramatic drapery.</Callout>
          <ImageGrid
            images={[
              { src: `${IMG}/he-23.jpg`, alt: "Hawthorn East — master bedroom with S-fold stonewashed linen drapery" },
              { src: `${IMG}/he-22.jpg`, alt: "Hawthorn East — master bedroom puddling linen curtains" },
              { src: `${IMG}/he-21.jpg`, alt: "Hawthorn East — master bedroom Mokum Satori linen drapery" },
              { src: `${IMG}/he-20.jpg`, alt: "Hawthorn East — master bedroom blockout-lined sheer drapery detail" },
            ]}
          />
        </div>
      </section>

      {/* Closing — TipTop Blinds Touch */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <SectionHeading>The TipTop Blinds Touch</SectionHeading>
            <Body>
              {`This Hawthorn East home is a testament to what happens when exceptional interior design meets thoughtfully executed window furnishings. Every treatment was carefully selected to complement the room it lives in—never overpowering, always enhancing.

From decorative rods to tailored pelmets and flowing sheers, each detail plays a role in shaping the experience of the space.`}
            </Body>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Inspired by this transformation?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Visit our Clayton showroom to explore fabrics, finishes, and solutions that can bring your own project to life—or speak with our team to start creating something truly special.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/showroom">Visit Our Showroom</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default HawthornEastProjectPage;
