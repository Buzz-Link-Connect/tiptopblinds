import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { caseStudies, type CaseStudy } from "@/data/projectCaseStudies";

export function ProjectCards({ projects }: { projects: CaseStudy[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => {
        const image = project.media?.find((item) => item.kind !== "video");
        return (
          <article key={project.id} className="min-w-0 border border-border bg-background">
            <Link to={`/projects/case-studies/${project.id}`} className="group flex h-full flex-col">
              {image && (
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="label-uppercase mb-2 block text-muted-foreground">{project.suburb}</span>
                <h3 className="mb-4 text-xl font-light text-foreground">{project.title}</h3>
                <span className="mt-auto inline-flex items-center text-sm font-medium text-foreground">
                  View project <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

interface RecentProjectsProps {
  suburbHub?: string;
  suburb?: string;
  productTags?: string[];
  productName?: string;
  excludeId?: string;
}

/** Automatic cross-links: a new matching data entry is all a page needs. */
export default function RecentProjects({ suburbHub, suburb, productTags, productName, excludeId }: RecentProjectsProps) {
  const matches = caseStudies
    .filter((project) => project.id !== excludeId)
    .filter((project) => suburbHub
      ? project.suburbHub === suburbHub
      : productTags?.some((tag) => project.productTags?.includes(tag)))
    .slice(0, 3);

  if (matches.length === 0) return null;

  const heading = suburbHub
    ? `Recent projects in ${suburb ?? matches[0]?.suburb ?? "your area"}`
    : `${productName ?? "Window furnishing"} projects across Melbourne`;

  return (
    <section className="section-padding bg-secondary/30" aria-labelledby="recent-projects-heading">
      <div className="container mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-uppercase mb-3 block">Our work</span>
            <h2 id="recent-projects-heading" className="heading-section text-foreground">{heading}</h2>
          </div>
          <Link to="/projects" className="inline-flex items-center text-sm font-medium text-foreground underline underline-offset-4">
            See all projects <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ProjectCards projects={matches} />
      </div>
    </section>
  );
}
