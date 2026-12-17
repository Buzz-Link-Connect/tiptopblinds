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
  /** "lead" is the wide opening card, "tall" the two-across grid card and "portrait" the narrower three-across card. */
  shape?: "lead" | "tall" | "portrait";
  /** Only for the first image a visitor sees. */
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}

// Heights are kept well under the viewport so two rows of work show at once.
const SHAPES = {
  lead: "aspect-[5/4] sm:aspect-[2/1] lg:aspect-[11/4]",
  tall: "aspect-[5/4] sm:aspect-[4/5] lg:aspect-[5/4]",
  portrait: "aspect-[5/4] sm:aspect-[4/5]",
} as const;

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
        className={`group relative isolate block overflow-hidden rounded-sm bg-foreground ${SHAPES[shape]}`}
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
        <div className={`photo-scrim absolute inset-x-0 bottom-0 text-background ${lead ? "px-6 pb-6 pt-28 md:px-10 md:pb-8" : "px-5 pb-5 pt-28 md:px-7 md:pb-6"}`}>
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-background">{project.location}</span>
          <Heading className={`font-light tracking-tight text-background ${lead ? "max-w-3xl text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}>
            {project.title}
          </Heading>
          {project.chips && project.chips.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Products used">
              {project.chips.map((chip) => (
                <li key={chip} className="rounded-sm border border-background/50 px-2 py-1 text-[10px] leading-tight tracking-wide text-background">{chip}</li>
              ))}
            </ul>
          )}
        </div>
      </Link>
    </article>
  );
}
