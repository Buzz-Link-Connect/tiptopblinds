import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="label-uppercase block mb-4">Get Started Today</span>
          <h2 className="heading-section text-foreground mb-6">
            Ready to Transform Your Home?
          </h2>
          <p className="text-body-lg mb-10">
            Book your complimentary in-home consultation. Our expert consultants 
            will measure your windows, discuss your requirements, and provide a 
            no-obligation quote tailored to your needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Book Your Free Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl">
              <Link to="/products">Browse Our Collection</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
