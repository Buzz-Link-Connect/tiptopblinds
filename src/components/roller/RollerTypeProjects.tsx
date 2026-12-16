import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { ProjectCards } from "@/components/RecentProjects";
import { rollerProjectSuburbs, rollerProjectsForPage, type RollerType } from "@/data/rollerProjects";

const SITE = "https://tiptopblinds.com.au";
const CARD_LIMIT = 6;

interface RollerTypeProjectsProps {
  /** Roller blind types this page is about; omit on the main roller blinds page. */
  types?: readonly RollerType[];
  /** Lower-case type name used in the heading, for example "blockout roller blind". */
  typeLabel?: string;
  /** Path of the page showing the block, used to identify its project list. */
  pagePath: string;
  /** Replaces the default heading where the page already uses it. */
  heading?: string;
}

/** Matching roller blind case studies for a product page, with an ItemList for search engines. */
export default function RollerTypeProjects({ types, typeLabel, pagePath, heading: headingOverride }: RollerTypeProjectsProps) {
  const { projects, matched } = rollerProjectsForPage(types);
  if (projects.length === 0) return null;
  const heading = headingOverride ?? `Recent ${matched && typeLabel ? typeLabel : "roller blind"} projects in Melbourne`;
  const cards = projects.slice(0, CARD_LIMIT);
  const more = projects.slice(CARD_LIMIT);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE}${pagePath}#projects`,
    name: heading,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${project.h1 ?? project.title}${project.suburb === "Melbourne" ? "" : ` (${project.suburb})`}`,
      url: `${SITE}/projects/case-studies/${project.id}`,
    })),
  };

  return (
    <section className="section-padding bg-secondary/30" aria-labelledby="roller-case-studies-heading">
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <div className="container mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-uppercase mb-3 block">Our work</span>
            <h2 id="roller-case-studies-heading" className="heading-section text-foreground">{heading}</h2>
          </div>
          <Link to="/projects?product=roller-blinds" className="inline-flex items-center text-sm font-medium text-foreground underline underline-offset-4">
            See all roller blind projects <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ProjectCards projects={cards} />
        {more.length > 0 && (
          <div className="mt-10">
            <h3 className="label-uppercase mb-4">More {matched && typeLabel ? typeLabel : "roller blind"} projects</h3>
            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {more.map((project) => (
                <li key={project.id} className="min-w-0 text-sm">
                  <Link to={`/projects/case-studies/${project.id}`} className="text-foreground underline underline-offset-4">{project.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-10 border-t border-border pt-6">
          <h3 className="label-uppercase mb-4">Roller blind projects by suburb</h3>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {rollerProjectSuburbs.map((suburb) => (
              <li key={suburb.path}><Link to={suburb.path} className="text-foreground underline underline-offset-4">{suburb.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
