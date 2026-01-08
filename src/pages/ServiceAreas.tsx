import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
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
            We Service All Major Australian Cities
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            Tip Top Blinds provides premium window furnishings across Australia. 
            Our expert consultants offer free in-home measure and quote services in your area.
          </p>
        </div>
      </section>

      {/* Service Regions */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="space-y-16">
            {serviceRegions.map((region) => (
              <div key={region.slug}>
                <div className="flex items-center gap-3 mb-8">
                  <MapPin className="w-6 h-6 text-accent" />
                  <h2 className="heading-section text-foreground">{region.name}</h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {region.suburbs.map((suburb) => (
                    <Link
                      key={suburb.slug}
                      to={`/service-areas/${suburb.slug}`}
                      className="group p-6 bg-secondary rounded-sm hover:bg-secondary/80 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-foreground group-hover:text-accent transition-colors mb-1">
                            {suburb.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {suburb.postcode}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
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
            Don't See Your Area?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Contact us to check if we service your suburb. We're constantly expanding our coverage areas.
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
