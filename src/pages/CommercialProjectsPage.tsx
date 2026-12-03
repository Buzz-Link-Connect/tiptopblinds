import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import { commercialProjects } from "@/data/commercialProjects";
import CommercialProjectCTA from "@/components/CommercialProjectCTA";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/LazyImage";



const CommercialProjectsPage = () => {
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Explore Tiptop Blinds' commercial window furnishing projects including cafes, schools, hospitals, universities and apartment complexes across Melbourne.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Commercial Projects Melbourne | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Explore Tiptop Blinds' commercial window furnishing projects across Melbourne.");
  }, []);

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
                    src={project.images[project.heroIndex]}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-foreground mb-3">{project.title}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.listingDescription}</p>
                  <Button asChild variant="outline" className="mt-5"><Link to={`/projects/commercial/${project.slug}`}>View project<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CommercialProjectCTA />

      {/* JSON-LD */}
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Commercial Projects - Tiptop Blinds Melbourne",
        "description": "Explore Tiptop Blinds' commercial window furnishing projects across Melbourne.",
        "url": "https://tiptopblinds.com.au/projects/commercial",
        "mainEntity": {
          "@type": "Organization",
          "name": "Tiptop Blinds",
          "url": "https://tiptopblinds.com.au"
        }
      })}} />
    </Layout>
  );
};

export default CommercialProjectsPage;
