import { useEffect, useState } from "react";
import { commercialProjects } from "@/data/commercialProjects";
import { caseStudies } from "@/data/projectCaseStudies";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/LazyImage";

interface ProjectCard {
  kind?: "Residential" | "Commercial";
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
    image: "/projects/highett-townhouses/highett-townhouses-8.jpg",
    alt: "Highett VIC 3190 — boutique townhouse development by Tiptop Blinds",
    href: "/projects/highett",
  },
  {
    slug: "malvern",
    name: "Malvern VIC",
    location: "Malvern VIC",
    description:
      "A grand double-fronted Edwardian home where heritage charm meets considered renovation — timber plantation shutters, S-fold sheers, and tailored pinch-pleat curtains throughout.",
    image: "/projects/malvern/malvern-period-home-118.jpg",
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

type Filter = "All" | "Residential" | "Commercial";

const allProjects: ProjectCard[] = [
  ...projects.map((p) => ({ ...p, kind: "Residential" as const })),
  ...caseStudies.map((p) => {
    const text = (p.story ?? p.challenge ?? p.solution ?? []).join(" ");
    const photo = p.media?.find((m) => m.kind !== "video");
    return {
      kind: (p.type === "Residential" ? "Residential" : "Commercial") as ProjectCard["kind"],
      slug: p.id, name: p.title, location: p.suburb,
      description: text.length > 220 ? text.slice(0, 220).replace(/\s+\S*$/, "") + "…" : text,
      image: photo?.src ?? "", alt: photo?.alt ?? "", href: `/projects/case-studies/${p.id}`,
    };
  }),
  ...commercialProjects.map((p) => ({
    kind: "Commercial" as const, slug: p.slug, name: p.title, location: "Melbourne VIC",
    description: p.listingDescription.length > 220 ? p.listingDescription.slice(0, 220).replace(/\s+\S*$/, "") + "…" : p.listingDescription,
    image: p.images[p.heroIndex] ?? p.images[0], alt: `${p.title} — commercial window furnishings by Tiptop Blinds`,
    href: `/projects/commercial/${p.slug}`,
  })),
];

export const PROJECTS_DESC = "Real Melbourne homes and businesses fitted with roller blinds, curtains, sheers and shutters by Tiptop Blinds. See the rooms, the products and why we chose them.";

const ProjectsPage = () => {
  const [filter, setFilter] = useState<Filter>("All");
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc)
      metaDesc.setAttribute(
        "content",
        PROJECTS_DESC
      );
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", "Window Furnishing Projects Melbourne | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc)
      ogDesc.setAttribute(
        "content",
        PROJECTS_DESC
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
      <section className="section-padding" aria-labelledby="all-projects">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="all-projects" className="heading-section text-foreground">All projects <span className="text-muted-foreground font-light">({allProjects.length})</span></h2>
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {(["All", "Residential", "Commercial"] as Filter[]).map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                  className={`rounded-sm border px-5 py-2.5 text-sm transition-colors ${filter === f ? "border-foreground bg-foreground text-background" : "border-border bg-background text-foreground hover:border-foreground"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project) => (
              <article key={project.href} className={`group ${filter !== "All" && project.kind !== filter ? "hidden" : ""}`}>
                <Link to={project.href} className="flex h-full flex-col">
                  <div className="aspect-[13/10] overflow-hidden rounded-sm bg-secondary">
                    {project.image ? (
                      <img src={project.image} alt={project.alt} loading="lazy" decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-end p-6 bg-primary text-primary-foreground">
                        <span className="label-uppercase text-primary-foreground/70 mb-2">{project.location}</span>
                        <span className="text-2xl font-light">{project.name}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col pt-5">
                    <span className="label-uppercase block mb-2 text-muted-foreground">{project.kind} · {project.location}</span>
                    <h3 className="text-xl md:text-2xl font-light text-foreground mb-3 tracking-tight">{project.name}</h3>
                    <p className="text-body text-muted-foreground mb-5 line-clamp-3">{project.description}</p>
                    <span className="mt-auto inline-flex items-center text-sm font-medium text-foreground">
                      View project <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </article>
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
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: allProjects.length,
              itemListElement: allProjects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `https://tiptopblinds.com.au${p.href}`,
                name: p.name,
              })),
            },
          }),
        }}
      />
    </Layout>
  );
};

export default ProjectsPage;
