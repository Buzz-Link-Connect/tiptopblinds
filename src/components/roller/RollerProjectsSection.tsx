import { Link } from "@/lib/router-compat";

// Verbatim project-page excerpts and existing project photos; no page-module imports.
const projects = [
  {
    suburb: "Mount Eliza",
    path: "/projects/mount-eliza",
    image: "/projects/mount-eliza/me-39.jpg",
    alt: "Mount Eliza — children's bedroom with sheers and motorised blockout rollers",
    excerpt: "Motorised blockout roller blinds installed behind, controlled at the touch of a button",
  },
  {
    suburb: "Kew",
    path: "/projects/kew",
    image: "/projects/kew/115-2.jpg",
    alt: "Kew House — master bedroom motorised rollers with sheers",
    excerpt: "The master bedroom features motorised roller blinds with sheer curtains for both day and night privacy and light diffusion.",
  },
  {
    suburb: "Glen Waverley",
    path: "/projects/glen-waverley",
    image: "/projects/glen-waverley/hero.jpg",
    alt: "Glen Waverley — six-metre void with precision-planned motorised window furnishings",
    excerpt: "The final result includes striking six-metre drop motorised sheer curtains across three feature windows, paired with automated roller blinds to both the upper and lower sections of the void.",
  },
];

const RollerProjectsSection = () => (
  <section className="section-padding" aria-labelledby="roller-projects-heading">
    <div className="container mx-auto px-6 lg:px-8">
      <h2 id="roller-projects-heading" className="heading-section text-foreground mb-10">Recent roller blind projects in Melbourne</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Link key={project.path} to={project.path} className="group block rounded-sm overflow-hidden border border-border bg-card text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={project.image} alt={project.alt} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.08]" />
            </div>
            <div className="p-6">
              <h3 className="heading-subsection text-foreground mb-3">{project.suburb}</h3>
              <p className="text-body">{project.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default RollerProjectsSection;