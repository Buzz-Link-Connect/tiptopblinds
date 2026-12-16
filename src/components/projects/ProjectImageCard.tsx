import { Link } from "@/lib/router-compat";
import { projectImage } from "@/lib/projectImage";

export interface ProjectImageCardData {
  href: string;
  title: string;
  location: string;
  image: string;
  alt: string;
  chips?: string[];
}

interface ProjectImageCardProps {
  project: ProjectImageCardData;
  /** "lead" is the wide opening card; "tall" is the portrait grid card. */
  shape?: "lead" | "tall";
  /** Only for the first image a visitor sees. */
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}

/** Editorial project card: the photo fills the card and the details sit over it. */
export default function ProjectImageCard({ project, shape = "tall", priority = false, headingLevel: Heading = "h3" }: ProjectImageCardProps) {
  const lead = shape === "lead";
  const image = project.image
    ? projectImage(project.image, lead ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 1280px) 600px, (min-width: 640px) 50vw, 100vw")
    : null;
  return (
    <article className="min-w-0">
      <Link
        to={project.href}
        className={`group relative isolate block overflow-hidden rounded-sm bg-primary ${lead ? "aspect-[4/5] sm:aspect-[16/9]" : "aspect-[4/5]"}`}
      >
        {image && (
          <img
            {...image}
            alt={project.alt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-foreground/85 via-foreground/25 to-transparent" aria-hidden="true" />
        <div className={`absolute inset-x-0 bottom-0 text-background ${lead ? "p-6 md:p-10" : "p-5 md:p-7"}`}>
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-background/80">{project.location}</span>
          <Heading className={`font-light tracking-tight text-background ${lead ? "max-w-3xl text-2xl md:text-4xl" : "text-xl md:text-2xl"}`}>
            {project.title}
          </Heading>
          {project.chips && project.chips.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Products used">
              {project.chips.map((chip) => (
                <li key={chip} className="rounded-sm border border-background/40 px-2 py-1 text-[10px] leading-tight tracking-wide text-background/90">{chip}</li>
              ))}
            </ul>
          )}
        </div>
      </Link>
    </article>
  );
}
