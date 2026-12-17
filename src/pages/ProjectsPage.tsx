import { useEffect } from "react";
import { commercialProjects } from "@/data/commercialProjects";
import {
  caseStudies,
  caseStudyProductCategories,
  caseStudyShowcase,
  deriveProductCategories,
  PRODUCT_CATEGORY_LABELS,
  type ProductCategory,
} from "@/data/projectCaseStudies";
import { Link, useSearchParams } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCard from "@/components/projects/ProjectImageCard";
import { projectImage } from "@/lib/projectImage";

interface ProjectCard {
  kind?: "Residential" | "Commercial";
  slug: string;
  name: string;
  location: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  showcase: "featured" | "recent";
  productCategories: ProductCategory[];
}

const projects: Omit<ProjectCard, "showcase" | "productCategories">[] = [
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
    image: "/projects/mount-eliza/me-39.jpg",
    alt: "Mount Eliza bedroom with S-fold sheer curtains and a motorised blockout roller blind by Tiptop Blinds",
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

const PRODUCT_FILTERS = (Object.keys(PRODUCT_CATEGORY_LABELS) as ProductCategory[])
  .map((value) => ({ value, label: PRODUCT_CATEGORY_LABELS[value] }));

type ProductFilter = ProductCategory | "all";

const isProductCategory = (value: string | null): value is ProductCategory =>
  PRODUCT_FILTERS.some((category) => category.value === value);

const allProjects: ProjectCard[] = [
  ...projects.map((p) => ({
    ...p,
    kind: "Residential" as const,
    showcase: "featured" as const,
    productCategories: deriveProductCategories([p.name, p.description]),
  })),
  ...caseStudies.map((p) => {
    const text = (p.story ?? p.challenge ?? p.solution ?? []).join(" ");
    const photo = p.media?.find((m) => m.kind !== "video");
    return {
      kind: (p.type === "Residential" ? "Residential" : "Commercial") as ProjectCard["kind"],
      slug: p.id,
      name: p.title,
      location: p.suburb,
      description: text.length > 220 ? text.slice(0, 220).replace(/\s+\S*$/, "") + "…" : text,
      image: photo?.src ?? "",
      alt: photo?.alt ?? "",
      href: `/projects/case-studies/${p.id}`,
      showcase: caseStudyShowcase(p),
      productCategories: caseStudyProductCategories(p),
    };
  }),
  ...commercialProjects.map((p) => ({
    kind: "Commercial" as const,
    slug: p.slug,
    name: p.title,
    location: "Melbourne VIC",
    description: p.listingDescription.length > 220 ? p.listingDescription.slice(0, 220).replace(/\s+\S*$/, "") + "…" : p.listingDescription,
    image: p.images[p.heroIndex] ?? p.images[0] ?? "",
    alt: `${p.title} — commercial window furnishings by Tiptop Blinds`,
    href: `/projects/commercial/${p.slug}`,
    showcase: "featured" as const,
    productCategories: deriveProductCategories([p.title, p.listingDescription, ...p.paragraphs]),
  })),
];

const SITE = "https://tiptopblinds.com.au";
const PROJECTS_URL = `${SITE}/projects`;
const absoluteImage = (src: string) => {
  const url = projectImage(src, "100vw").src;
  return url.startsWith("http") ? url : SITE + url;
};

export const PROJECTS_DESC = "Real Melbourne homes and businesses fitted with roller blinds, curtains, sheers and shutters by Tiptop Blinds. See the rooms, the products and why we chose them.";

/** Collection page, the full list of projects and the breadcrumb. The business is referenced by its sitewide id. */
export const projectsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PROJECTS_URL}#webpage`,
      url: PROJECTS_URL,
      name: "Window Furnishing Projects Melbourne | Tiptop Blinds",
      description: PROJECTS_DESC,
      inLanguage: "en-AU",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#business` },
      breadcrumb: { "@id": `${PROJECTS_URL}#breadcrumb` },
      mainEntity: { "@id": `${PROJECTS_URL}#projects` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Tiptop Blinds",
      inLanguage: "en-AU",
      publisher: { "@id": `${SITE}/#business` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PROJECTS_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Projects", item: PROJECTS_URL },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${PROJECTS_URL}#projects`,
      name: "Tiptop Blinds projects",
      numberOfItems: allProjects.length,
      itemListElement: allProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: SITE + project.href,
        name: project.name,
        ...(project.image ? { image: absoluteImage(project.image) } : {}),
      })),
    },
  ],
};

const sectionCount = (count: number) => `${count} ${count === 1 ? "project" : "projects"}`;

function SectionHeading({ id, title, count }: { id: string; title: string; count: number }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-border pb-3 md:mb-6">
      <h2 id={id} className="text-xs font-medium uppercase tracking-[0.2em] text-foreground">{title}</h2>
      <span className="shrink-0 text-xs text-muted-foreground">{sectionCount(count)}</span>
    </div>
  );
}

const EMPTY = <p className="text-body text-muted-foreground" role="status">No projects yet for this product</p>;

const toCard = (project: ProjectCard) => ({
  href: project.href,
  title: project.name,
  // Whole-home projects are named after their suburb, so show the project type instead of repeating it.
  location: project.location === project.name ? (project.kind ?? project.location) : project.location,
  image: project.image,
  alt: project.alt,
  chips: project.productCategories.map((category) => PRODUCT_CATEGORY_LABELS[category]),
});

/** One wide lead card, then tall image cards two across. */
function FeaturedProjects({ projects }: { projects: ProjectCard[] }) {
  const [lead, ...rest] = projects;
  return (
    <section id="featured-projects" className="pb-16 md:pb-24" aria-labelledby="featured-projects-heading">
      <div className="container mx-auto px-6 lg:px-8">
        <SectionHeading id="featured-projects-heading" title="Featured Projects" count={projects.length} />
        {lead ? (
          <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
            <div className="sm:col-span-2">
              <ProjectImageCard project={toCard(lead)} shape="lead" priority />
            </div>
            {rest.map((project) => <ProjectImageCard key={project.href} project={toCard(project)} />)}
          </div>
        ) : EMPTY}
      </div>
    </section>
  );
}

/** Tighter grid: a 4:3 photo with the title and suburb beneath it. */
function RecentInstallations({ projects }: { projects: ProjectCard[] }) {
  return (
    <section id="recent-installations" className="bg-secondary/30 py-16 md:py-24" aria-labelledby="recent-installations-heading">
      <div className="container mx-auto px-6 lg:px-8">
        <SectionHeading id="recent-installations-heading" title="Recent Installations" count={projects.length} />
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.href} className="min-w-0">
                <Link to={project.href} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                    {project.image && (
                      <img
                        {...projectImage(project.image, "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw")}
                        alt={project.alt}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                      />
                    )}
                  </div>
                  <span className="mt-4 block text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">{project.location}</span>
                  <h3 className="mt-1.5 text-base font-normal leading-snug text-foreground underline-offset-4 group-hover:underline">{project.name}</h3>
                </Link>
              </article>
            ))}
          </div>
        ) : EMPTY}
      </div>
    </section>
  );
}

const ProjectsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedProduct = searchParams.get("product");
  const filter: ProductFilter = isProductCategory(requestedProduct) ? requestedProduct : "all";
  const availableCategories = PRODUCT_FILTERS.filter(({ value }) =>
    allProjects.some((project) => project.productCategories.includes(value)),
  );
  const matchesFilter = (project: ProjectCard) => filter === "all" || project.productCategories.includes(filter);
  const featuredProjects = allProjects.filter((project) => project.showcase === "featured" && matchesFilter(project));
  const recentProjects = allProjects.filter((project) => project.showcase === "recent" && matchesFilter(project));

  const selectFilter = (nextFilter: ProductFilter) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (nextFilter === "all") next.delete("product");
      else next.set("product", nextFilter);
      return next;
    }, { replace: true });
  };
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
      {/* Compact header: the work starts straight away */}
      <section className="pt-40 md:pt-44 lg:pt-56" aria-labelledby="projects-title">
        <div className="container mx-auto px-6 lg:px-8">
          <span className="label-uppercase mb-2 block">Our work</span>
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-10">
            <h1 id="projects-title" className="text-4xl font-semibold leading-none tracking-tight text-foreground md:text-5xl">Projects</h1>
            <p className="text-body max-w-xl md:pb-1 md:text-right">Real Melbourne homes and businesses, fitted by our Clayton team.</p>
          </div>
          <div role="group" aria-label="Filter projects by product" className="-mx-6 mt-6 flex gap-2 overflow-x-auto px-6 pb-6 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-8">
            <button
              type="button"
              aria-pressed={filter === "all"}
              aria-controls="featured-projects recent-installations"
              onClick={() => selectFilter("all")}
              className={`shrink-0 whitespace-nowrap rounded-sm border px-4 py-2 text-sm transition-colors ${filter === "all" ? "border-foreground bg-foreground text-background" : "border-border bg-background text-foreground hover:border-foreground"}`}
            >
              All
            </button>
            {availableCategories.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                aria-controls="featured-projects recent-installations"
                onClick={() => selectFilter(value)}
                className={`shrink-0 whitespace-nowrap rounded-sm border px-4 py-2 text-sm transition-colors ${filter === value ? "border-foreground bg-foreground text-background" : "border-border bg-background text-foreground hover:border-foreground"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProjects projects={featuredProjects} />
      <RecentInstallations projects={recentProjects} />

      {/* Planning notes, kept below the work */}
      <section className="py-16 md:py-24" aria-labelledby="projects-planning-heading">
        <div className="container mx-auto grid gap-8 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:px-8">
          <h2 id="projects-planning-heading" className="text-2xl font-light leading-snug tracking-tight text-foreground md:text-3xl">Window Furnishings Planned Around the Home</h2>
          <div className="text-sm leading-relaxed text-muted-foreground md:columns-2 md:gap-10 [&>p]:mb-5 [&>p]:break-inside-avoid">
            <p>Explore real Melbourne homes fitted with made-to-measure curtains, blinds and shutters. These projects show how our Clayton team handles period rooms, new builds, tall voids, coastal light and whole-home installations.</p>
            <p>Every home asks something different of its window furnishings. A bedroom may need reliable blockout, while a living room may need soft daylight and privacy. Large glass doors need a treatment that opens easily. High windows and voids may be safer and simpler with motorisation. Period homes can need careful fitting around existing frames, cornices and decorative details.</p>
            <p>Our project work covers new homes, renovations, townhouses and established Melbourne residences. We can work through one important room or plan a consistent finish across the whole home. The examples above include sheer and blockout curtains, roller blinds, plantation shutters, curved tracks and motorised systems. Each project page explains the products used and the practical reason behind the choice.</p>
            <p>The process starts with a free measure and quote. We look at the windows, how each room is used, the direction of the light and the finish you want. You can also visit our Clayton showroom to compare fabrics, colours, tracks and working displays before making a decision. Products are then made to measure in our Clayton factory and fitted by our installation team.</p>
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

      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }} />
    </Layout>
  );
};

export default ProjectsPage;
