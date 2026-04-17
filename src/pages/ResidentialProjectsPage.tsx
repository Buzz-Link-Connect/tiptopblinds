import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/LazyImage";

interface Project {
  title: string;
  image: string;
  description: string;
  href?: string;
}

const residentialProjects: Project[] = [
  {
    title: "13a Telford Highett",
    image: "https://www.dropbox.com/scl/fi/cvki0cpr1vd1gjdnfojlq/13a-Telford-8.jpg?rlkey=m6nswo0h9rf5fbxaafsqf61x0&st=ebq73sq6&raw=1",
    description: "A boutique development of two high-end, contemporary townhouses featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout.",
    href: "/projects/residential/13a-telford-highett",
  },
  {
    title: "Berwick Beauty",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2025/05/TipTopBlinds_Berwick-7-scaled.jpg",
    description: "The Molesworth Street residence, designed by Bojan Simic Architecture, is a contemporary ode to family luxury. Living zones and accommodations surround a central alfresco oasis, while the interior boasts light and airy spaces, including a magnificent marble kitchen.",
  },
  {
    title: "River View Luxury",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/ArborSt-tiptopblinds-18-Melbourne-scaled.jpeg",
    description: "The Arbor Street property lied on the Yarra River, with large windows capturing the riverside views, facing popular walking trails — expertly designed by Soft Loud Architects.",
  },
  {
    title: "Period Charm",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/MelbyAve-tiptopblinds-17-Melbourne-3-scaled.jpg",
    description: "This Melby Avenue home built by Campbell Bott was an Edwardian restoration with period charm. Architect Rifka Kinderman designed a modernised, stylish home that highlighted the beauty of its traditional design features.",
  },
  {
    title: "Natural Light Haven",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/Ercildoune-tiptopblinds-004.jpeg",
    description: "The contemporary residence located on Ercildoune St was built by Shoalhaven Constructions to use natural light as its main design feature. Large floor-to-ceiling windows were abundant, lighting the home with a soft glow that was complemented by a sleek, modern white-toned palette, designed by architect Tom Koroneos.",
  },
  {
    title: "Marble Masterpiece",
    image: "https://tiptopblinds.com.au/wp-content/uploads/2023/02/Molesworth-tiptopblinds-105-scaled.jpeg",
    description: "The Molesworth Street residence, designed by Bojan Simic Architecture, is a contemporary ode to family luxury. Living zones and accommodations surround a central alfresco oasis, while the interior boasts light and airy spaces, including a magnificent marble kitchen.",
  },
];

const ResidentialProjectsPage = () => {
  useEffect(() => {
    document.title = "Residential Projects | Luxury Home Window Furnishings Melbourne | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Discover Tiptop Blinds' residential window furnishing projects across Melbourne. From contemporary homes to Edwardian restorations, see our expert installations.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Residential Projects | Luxury Home Window Furnishings Melbourne");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Discover Tiptop Blinds' residential window furnishing projects across Melbourne.");
  }, []);

  return (
    <Layout>

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Our Portfolio</span>
          <h1 className="heading-display text-foreground mb-6">
            Residential <em className="font-serif not-italic text-primary">Projects</em>
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            Discover how we've added the perfect finishing touch to Melbourne's most beautiful homes with premium window furnishings and outdoor shade solutions.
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
            {residentialProjects.map((project, index) => {
              const cardInner = (
                <>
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
                </>
              );
              return project.href ? (
                <Link key={index} to={project.href} className="group bg-secondary rounded-sm overflow-hidden block">
                  {cardInner}
                </Link>
              ) : (
                <div key={index} className="group bg-secondary rounded-sm overflow-hidden">
                  {cardInner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Ready to Transform Your Home?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Let our expert team help you choose the perfect window furnishings for your home. Book a complimentary in-home consultation or visit our Clayton showroom.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Book Free Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/projects/commercial">View Commercial Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Residential Projects - Tiptop Blinds Melbourne",
        "description": "Discover Tiptop Blinds' residential window furnishing projects across Melbourne.",
        "url": "https://tiptopblinds.lovable.app/projects/residential",
        "mainEntity": {
          "@type": "Organization",
          "name": "Tiptop Blinds",
          "url": "https://tiptopblinds.lovable.app"
        }
      })}} />
    </Layout>
  );
};

export default ResidentialProjectsPage;
