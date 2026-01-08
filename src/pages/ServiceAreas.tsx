import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { serviceRegions } from "@/data/serviceAreas";

const ServiceAreas = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Service Areas</span>
          <h1 className="heading-display text-foreground mb-6">
            Serving Melbourne's South East
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto mb-8">
            Based in Clayton, Victoria, Tip Top Blinds provides premium window furnishings 
            to homes and businesses within a 15km radius. Our expert consultants offer free 
            in-home measure and quote services in your area.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="premium" size="lg">
              <Link to="/contact">
                Book Free Measure
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="lg">
              <a href="tel:0395444999">
                <Phone className="w-4 h-4 mr-2" />
                (03) 9544 4999
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Visit Our Showroom */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="bg-primary rounded-sm p-8 md:p-12 text-center">
            <MapPin className="w-10 h-10 text-accent mx-auto mb-4" />
            <h2 className="heading-section text-primary-foreground mb-4">
              Visit Our Clayton Showroom
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-6 max-w-xl mx-auto">
              Experience our full range of blinds, curtains, shutters and awnings. 
              Our expert team is ready to help you find the perfect window furnishings.
            </p>
            <address className="not-italic text-primary-foreground/80 mb-6">
              <strong className="text-primary-foreground">Tip Top Blinds</strong><br />
              123 Centre Road, Clayton VIC 3168
            </address>
            <Button asChild variant="brass">
              <a 
                href="https://maps.google.com/?q=Clayton+VIC+3168" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Get Directions
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Service Regions */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Areas We Service</span>
            <h2 className="heading-section text-foreground">
              Find Your Suburb
            </h2>
          </div>
          
          <div className="space-y-12">
            {serviceRegions.map((region) => (
              <div key={region.slug}>
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-5 h-5 text-accent" />
                  <h3 className="font-serif text-xl font-medium text-foreground">{region.name}</h3>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {region.suburbs.map((suburb) => (
                    <Link
                      key={suburb.slug}
                      to={`/service-areas/${suburb.slug}`}
                      className="group p-4 bg-background rounded-sm hover:bg-background/80 transition-colors border border-border"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-foreground group-hover:text-accent transition-colors text-sm">
                            {suburb.name}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {suburb.postcode}
                          </p>
                        </div>
                        <ArrowRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                      </div>
                    </Link>
                  ))}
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
            Don't See Your Suburb?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Contact us to check if we service your area. We may be able to accommodate 
            locations just outside our standard service zone.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/contact">
              Contact Us Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceAreas;
