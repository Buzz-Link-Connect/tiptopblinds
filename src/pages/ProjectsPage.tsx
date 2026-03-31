import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, Home, Ruler, Zap, Palette } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import LazyImage from "@/components/LazyImage";

const ProjectsPage = () => {
  useEffect(() => {
    document.title = "Projects | Commercial & Residential Window Furnishings Melbourne | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Explore Tiptop Blinds' commercial and residential window furnishing projects across Melbourne. From cafes and schools to luxury homes, see our expert installations.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Projects | Commercial & Residential Window Furnishings Melbourne");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Explore Tiptop Blinds' commercial and residential window furnishing projects across Melbourne.");
  }, []);

  const { openCalendly, CalendlyDialog } = useCalendly();

  return (
    <Layout>

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Our Portfolio</span>
          <h1 className="heading-display text-foreground mb-6">Projects</h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            Discover how Tiptop Blinds has transformed commercial and residential spaces across Melbourne with premium window furnishings and outdoor shade solutions.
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

      {/* Commercial Projects */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="aspect-[4/3] overflow-hidden rounded-sm">
              <LazyImage
                src="https://tiptopblinds.com.au/wp-content/uploads/2025/01/commercial-projects-img2.jpg"
                alt="Commercial window furnishing projects by Tiptop Blinds Melbourne"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="heading-section text-foreground mb-6">
                Commercial <em className="font-serif not-italic text-primary">Projects</em>
              </h2>
              <div className="space-y-4 text-body text-muted-foreground">
                <p>
                  At Tiptop Blinds, we specialise in providing high-quality window furnishings for commercial projects, working closely with commercial builders from project inception to completion. We collaborate with builders during the tendering process, offering competitive quotes for projects they are tendering based on architectural plans and specifications. Whether adhering to specified fabrics and hardware or offering tailored recommendations within the project scope, we ensure the window furnishings and outdoor shade solutions meet design and functional requirements.
                </p>
                <p>
                  Our team works alongside builders throughout the process, offering guidance on motorised products and direction on molex cable requirements and placement instructions. As the project nears completion, we manufacture and install the blinds, curtains, awnings and retractable roof systems, coordinating with builders to ensure timely and efficient installation, as window furnishings are often the final elements to be added.
                </p>
                <p>
                  We have extensive experience managing commercial projects valued between $10,000 and $500,000 and have established long-term relationships with many of Melbourne's leading commercial firms. Our commitment to quality, reliability, and timely execution has earned us the trust of builders across the city for years.
                </p>
              </div>
              <Button asChild variant="brass" size="lg" className="mt-8">
                <Link to="/projects/commercial">
                  View Commercial Projects
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Residential Projects */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="order-2 lg:order-1">
              <h2 className="heading-section text-foreground mb-6">
                Residential <em className="font-serif not-italic text-primary">Projects</em>
              </h2>
              <div className="space-y-4 text-body text-muted-foreground">
                <p>
                  Tiptop Blinds is the trusted partner for many of Melbourne's leading new home builders and renovators, providing exceptional window furnishing solutions and outdoor shade systems for residential projects. We offer a full-service experience to homeowners designing their dream homes, starting with tailored quotes based on architectural plans and drawings. Our expert team provides in-home consultations, bringing fabric samples and images to help clients make informed decisions about their window treatments.
                </p>
                <p>
                  We also offer a complimentary 60-minute showroom consultation with our window furnishing designer, where we review your plans and suggest the perfect solutions for each space, considering both style and budget. We often recommend outdoor awnings for areas with high sun exposure to protect interiors and enhance comfort.
                </p>
                <p>
                  Tiptop Blinds works closely with architects, interior designers, and landscape designers to help bring their visions to life, ensuring the window treatments complement the overall design. With years of experience, we've enjoyed adding the perfect finishing touch to thousands of Melbourne's most beautiful homes, making us the go-to choice for high-quality, stylish window furnishings.
                </p>
              </div>
              <Button asChild variant="brass" size="lg" className="mt-8">
                <Link to="/projects/residential">
                  View Residential Projects
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="order-1 lg:order-2 aspect-[4/3] overflow-hidden rounded-sm">
              <LazyImage
                src="https://tiptopblinds.com.au/wp-content/uploads/2025/01/residential-projects-img.jpg"
                alt="Residential window furnishing projects by Tiptop Blinds Melbourne"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Supplying from Melbourne Factory */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <h2 className="heading-section text-center text-foreground mb-12">
            Supplying Direct from Our <em className="font-serif not-italic text-primary">Melbourne Factory</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-secondary rounded-sm">
              <Ruler className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-3">Ensure a Perfect Fit</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Our team of experts will measure and install your window coverings to ensure the perfect fit every time. Whether you want to fit inside your window reveal or mount in a plaster pelmet to conceal a header, our technicians provide expert advice and an exact measure and fit.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link to="/contact">Get a Free Measure & Quote</Link>
              </Button>
            </div>
            <div className="text-center p-8 bg-secondary rounded-sm">
              <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-3">Effortless Motorisation</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Tiptop offers the latest Somfy or Alpha motors for the ultimate in affordable home automation. Light sensors and timers enable full control of the opening and closing of your curtains and blinds. Control through Alexa or Google Home from your smartphone.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link to="/products/motorisation">Visit Motorised Solutions</Link>
              </Button>
            </div>
            <div className="text-center p-8 bg-secondary rounded-sm">
              <Palette className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-3">Extensive Fabrics & Finishes</h3>
              <p className="text-muted-foreground text-sm mb-6">
                You will be spoilt for choice with our large and luxurious selection of fabrics, tones, textures, hardware and finishes. Choose from our wide selection of blockout, light filtering, sheer or sunscreen fabrics sourced from local and international suppliers.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link to="/showroom">Explore Our Range</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Consult the Experts */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8">
          <h2 className="heading-section text-center text-primary-foreground mb-12">
            Consult the Interior Design <em className="font-serif not-italic">Experts</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-primary-foreground/10 rounded-sm p-8 text-center">
              <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6">
                <LazyImage
                  src="https://tiptopblinds.com.au/wp-content/uploads/2022/12/showroom-768x695.png"
                  alt="Tiptop Blinds Clayton Showroom"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-3">Premium Design Experience</h3>
              <p className="text-primary-foreground/80 mb-6">
                Visit our Inspiration Showroom for an immersive design experience, where you can explore the latest trends, customisable options and allow our expert consultants to bring your vision to life.
              </p>
              <Button variant="brass" size="lg" onClick={openCalendly}>Book a Showroom Visit</Button>
            </div>
            <div className="bg-primary-foreground/10 rounded-sm p-8 text-center">
              <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6">
                <LazyImage
                  src="https://tiptopblinds.com.au/wp-content/uploads/2022/12/in-home-consultation-interior-design-advice-tiptop-blinds-melbourne-1024x927.png"
                  alt="In-home consultation with Tiptop Blinds"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-3">In-Home Style Consultation</h3>
              <p className="text-primary-foreground/80 mb-6">
                Get a complimentary in-home consultation from our leading designers and receive a free measure & quote with expert product advice. Discover the best window solutions for your project.
              </p>
              <Button asChild variant="brass" size="lg">
                <Link to="/contact">Book Your Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Projects - Tiptop Blinds Melbourne",
        "description": "Explore Tiptop Blinds' commercial and residential window furnishing projects across Melbourne.",
        "url": "https://tiptopblinds.lovable.app/projects",
        "mainEntity": {
          "@type": "Organization",
          "name": "Tiptop Blinds",
          "url": "https://tiptopblinds.lovable.app",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "46-50 Buckland Street",
            "addressLocality": "Clayton",
            "addressRegion": "VIC",
            "postalCode": "3168",
            "addressCountry": "AU"
          },
          "telephone": "(03) 9544 4999"
        }
      })}} />
    <CalendlyDialog />
    </Layout>
  );
};

export default ProjectsPage;
