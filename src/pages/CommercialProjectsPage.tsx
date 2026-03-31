import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import LazyImage from "@/components/LazyImage";

interface Project {
  title: string;
  image: string;
  description: string;
}

const commercialProjects: Project[] = [
  {
    title: "Spot On Cafe - Cafe Blinds",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/tip-top-blinds-spot-on-cafe-melbourne-1.jpg",
    description: "The modern Australian café featured natural light throughout the breakfast and lunch venue, and flexible window covering options were required to manage the flow of sunlight throughout different times of day.",
  },
  {
    title: "Ferrars Street, Montague Square",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/Element-5-Ferrars-St-Montague-Square-Commercial-Project-Tiptop-Blinds-Melbourne-3.jpg",
    description: "Located in an inner city development, this vast, versatile development features floors for office and medical facilities, topped with commercial space, plus many floors of luxury apartments.",
  },
  {
    title: "Ripponlea Apartment Project by Element Five",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/element-five-ripponlea-commercial-projects-window-furnishings-by-tiptop-blinds-melbourne.jpg",
    description: "This apartment block located in the charming suburb of Ripponlea features sweeping views, floor-to-ceiling windows, and natural light as a design feature.",
  },
  {
    title: "St. John's Regional College",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/tip-top-blinds-st-johns-2.jpg",
    description: "The refurbishment included both interior and external areas, with extensive coordination across two live school environments. Tiptop Blinds provided contemporary, stylish window covering solutions to suit each space within this large-scale project.",
  },
  {
    title: "Monash Medical Centre Emergency Department",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/Monash-Medical-Stage-1-Finals-23.jpg",
    description: "The redevelopment of the Monash Medical Centre Emergency Department included a dedicated children's emergency department, an expansion of the existing emergency department, short stay units, refurbishments, new hubs and facilities, and more.",
  },
  {
    title: "Eynesbury Primary School",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/EynesburyPSELC08.jpg",
    description: "The 50,000 metre-squared property required window furnishings for its many buildings, rooms, and spaces. Tiptop Blinds provided contemporary, stylish solutions for modern functionality in the large-scale building.",
  },
  {
    title: "Parkdale Yacht Club Redevelopment",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/parkdale-yacht-club-tip-top-blinds-melbourne-1-.jpeg",
    description: "The Parkdale Yacht Club required a contemporary redesign to bring in significant upgrades to the space, facilities, and amenities.",
  },
  {
    title: "La Trobe University School of Nursing BS1",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/La-Trobe-University-School-of-Nursing.jpg",
    description: "This $1.5M upgrade project involved a fit-out of the School of Nursing upgrade project. With requirements involving a quick timeline before students returned to campus, and the need for hospital grade finishes, the architect enlisted Tiptop Blinds for modern, state of the art window furnishings in this elevated space.",
  },
];

const CommercialProjectsPage = () => {
  useEffect(() => {
    document.title = "Commercial Projects | Window Furnishings for Businesses Melbourne | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Explore Tiptop Blinds' commercial window furnishing projects including cafes, schools, hospitals, universities and apartment complexes across Melbourne.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Commercial Projects | Window Furnishings for Businesses Melbourne");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Explore Tiptop Blinds' commercial window furnishing projects across Melbourne.");
  }, []);

  const { openCalendly, CalendlyDialog } = useCalendly();

  return (
    <Layout>

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Our Portfolio</span>
          <h1 className="heading-display text-foreground mb-6">
            Commercial <em className="font-serif not-italic text-primary">Projects</em>
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            From cafes and schools to hospitals and apartment complexes, discover how Tiptop Blinds delivers premium window furnishing solutions for commercial spaces across Melbourne.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button asChild variant="brass" size="lg">
              <Link to="/showroom">Visit Showroom</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Book Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {commercialProjects.map((project, index) => (
              <div key={index} className="group bg-secondary rounded-sm overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden">
                  <LazyImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-foreground mb-3">{project.title}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Have a Commercial Project?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            We work closely with builders, architects and designers to deliver premium window furnishing solutions for commercial projects of all sizes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/projects/residential">View Residential Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Commercial Projects - Tiptop Blinds Melbourne",
        "description": "Explore Tiptop Blinds' commercial window furnishing projects across Melbourne.",
        "url": "https://tiptopblinds.lovable.app/projects/commercial",
        "mainEntity": {
          "@type": "Organization",
          "name": "Tiptop Blinds",
          "url": "https://tiptopblinds.lovable.app"
        }
      })}} />
    <CalendlyDialog />
    </Layout>
  );
};

export default CommercialProjectsPage;
