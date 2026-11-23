import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/LazyImage";

interface ProjectCard {
  slug: string;
  name: string;
  location: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

const projects: ProjectCard[] = [
  {
    slug: "highett",
    name: "Highett VIC 3190",
    location: "Highett VIC 3190",
    description:
      "A boutique development of two high-end, contemporary townhouses in Highett VIC 3190 — featuring wall-to-wall S-fold sheers, double curtain master suites, and a cohesive design language throughout.",
    image: "/projects/13a-telford-highett/13a-telford-8.jpg",
    alt: "Highett VIC 3190 — boutique townhouse development by Tiptop Blinds",
    href: "/projects/highett",
  },
  {
    slug: "malvern",
    name: "Malvern VIC",
    location: "Malvern VIC",
    description:
      "A grand double-fronted Edwardian home where heritage charm meets considered renovation — timber plantation shutters, S-fold sheers, and tailored pinch-pleat curtains throughout.",
    image: "/projects/malvern/52A-Molesworth-118.jpg",
    alt: "Malvern VIC — Edwardian home renovation by Tiptop Blinds",
    href: "/projects/malvern",
  },
  {
    slug: "kew",
    name: "Kew VIC",
    location: "Kew VIC",
    description:
      "A bold RAIA short-listed residence by architect Bojan Simic — motorised S-fold linen sheers, 6-metre void curtains, and a seamless indoor-outdoor connection throughout.",
    image: "/projects/kew/hero.jpg",
    alt: "Kew VIC — RAIA short-listed residence by Tiptop Blinds",
    href: "/projects/kew",
  },
  {
    slug: "mount-eliza",
    name: "Mount Eliza VIC",
    location: "Mount Eliza VIC",
    description:
      "A light-filled coastal home by Sky Architect Studio — layered S-fold sheers, motorised blockout blinds, and precision detailing across every window.",
    image: "/projects/mount-eliza/hero.jpg",
    alt: "Mount Eliza VIC — coastal residence by Sky Architect Studio with Tiptop Blinds window furnishings",
    href: "/projects/mount-eliza",
  },
  {
    slug: "caulfield-north",
    name: "Caulfield North VIC",
    location: "Caulfield North VIC",
    description:
      "A striking contemporary home by Tom Coroneos — soaring voids wrapped in sheers, double curtain bedrooms, curved walk-in robe tracks, and statement staircase shutters.",
    image: "/projects/caulfield-north/hero.jpg",
    alt: "Caulfield North VIC — contemporary residence by Tom Coroneos with Tiptop Blinds window furnishings",
    href: "/projects/caulfield-north",
  },
  {
    slug: "glen-waverley",
    name: "Glen Waverley VIC",
    location: "Glen Waverley VIC",
    description:
      "A Boutique Homes build anchored by a six-metre void — fully motorised sheers and roller blinds, precision Molex cabling, and early-stage automation planning from drawings.",
    image: "/projects/glen-waverley/hero.jpg",
    alt: "Glen Waverley VIC — Boutique Homes build with six-metre motorised sheer curtains by Tiptop Blinds",
    href: "/projects/glen-waverley",
  },
  {
    slug: "glen-iris",
    name: "Glen Iris VIC",
    location: "Glen Iris VIC",
    description:
      "A breathtaking custom home by Thomas Archer — motorised void sheers, wall-to-wall living room curtains, PVC bathroom shutters, and wrapped base rails on every roller blind.",
    image: "/projects/glen-iris/hero.jpg",
    alt: "Glen Iris VIC — custom Thomas Archer home with motorised sheers and roller blinds by Tiptop Blinds",
    href: "/projects/glen-iris",
  },
  {
    slug: "hawthorn-east",
    name: "Hawthorn East VIC",
    location: "Hawthorn East VIC",
    description:
      "A full-scale renovation by Studio Mira — decorative rods with S-fold sheers, bonded pelmets, puddling linen drapery, and layered window furnishings across every room.",
    image: "/projects/hawthorn-east/hero.jpg",
    alt: "Hawthorn East VIC — Studio Mira renovation with layered window furnishings by Tiptop Blinds",
    href: "/projects/hawthorn-east",
  },
];

const ProjectsPage = () => {
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc)
      metaDesc.setAttribute(
        "content",
        "A curated portfolio of premium window furnishing installations across Melbourne — featuring sheer curtains, motorised blinds, and outdoor shade systems by Tiptop Blinds."
      );
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", "Window Furnishing Projects Melbourne | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc)
      ogDesc.setAttribute(
        "content",
        "Explore our curated portfolio of premium window furnishing installations across Melbourne."
      );
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Our Portfolio</span>
          <h1 className="heading-display text-foreground mb-6">Our Projects</h1>
          <p className="text-body-lg max-w-2xl mx-auto text-muted-foreground">
            Explore real Melbourne homes fitted with made-to-measure curtains, blinds and shutters. These projects show how our Clayton team handles period rooms, new builds, tall voids, coastal light and whole-home installations.
          </p>
        </div>
      </section>

      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <h2 className="heading-section text-foreground mb-6">Window Furnishings Planned Around the Home</h2>
          <div className="space-y-5 text-body">
            <p>Every home asks something different of its window furnishings. A bedroom may need reliable blockout, while a living room may need soft daylight and privacy. Large glass doors need a treatment that opens easily. High windows and voids may be safer and simpler with motorisation. Period homes can need careful fitting around existing frames, cornices and decorative details.</p>
            <p>Our project work covers new homes, renovations, townhouses and established Melbourne residences. We can work through one important room or plan a consistent finish across the whole home. The examples below include sheer and blockout curtains, roller blinds, plantation shutters, curved tracks and motorised systems. Each project page explains the products used and the practical reason behind the choice.</p>
            <p>The process starts with a free measure and quote. We look at the windows, how each room is used, the direction of the light and the finish you want. You can also visit our Clayton showroom to compare fabrics, colours, tracks and working displays before making a decision. Products are then made to measure in our Clayton factory and fitted by our installation team.</p>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {projects.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group"
              >
                <Link to={project.href} className="block">
                  <div className="overflow-hidden rounded-sm bg-secondary">
                    <div className="md:aspect-[4/3] md:overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto md:h-full md:object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.04] block"
                      />
                    </div>
                    <div className="p-6 md:p-8 bg-background border border-t-0 border-border">
                      <span className="label-uppercase block mb-3 text-muted-foreground">
                        Residential Project
                      </span>
                      <h2 className="text-2xl md:text-3xl font-light text-foreground mb-4 tracking-tight">
                        {project.name}
                      </h2>
                      <p className="text-body text-muted-foreground mb-6">
                        {project.description}
                      </p>
                      <Button asChild variant="brass" size="lg">
                        <span className="inline-flex items-center">
                          View Project
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Button>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Start Your Project
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book a free in-home measure and quote. We will discuss the rooms, measure each opening and help you compare practical options before you decide.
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
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link to="/showroom">Visit Showroom</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Our Projects - Tiptop Blinds Melbourne",
            description:
              "A curated portfolio of premium window furnishing installations across Melbourne.",
            url: "https://tiptopblinds.com.au/projects",
            hasPart: projects.map((p) => ({
              "@type": "CreativeWork",
              name: p.name,
              url: `https://tiptopblinds.com.au${p.href}`,
              image: `https://tiptopblinds.com.au${p.image}`,
            })),
          }),
        }}
      />
    </Layout>
  );
};

export default ProjectsPage;
