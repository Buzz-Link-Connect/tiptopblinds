import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
export default function CommercialProjectCTA() { return (<section className="section-padding bg-primary">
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
      </section>); }
