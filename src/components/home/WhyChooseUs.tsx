import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  "Complimentary in-home consultation",
  "Expert design advice tailored to your space",
  "Premium materials and finishes",
  "Professional installation included",
  "Comprehensive product warranties",
  "After-sales support and service",
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="label-uppercase block mb-4">The Tip Top Difference</span>
            <h2 className="heading-section text-foreground mb-6">
              Why Discerning Homeowners Choose Us
            </h2>
            <p className="text-body-lg mb-8">
              For over 25 years, we've been transforming Australian homes with 
              beautifully crafted window furnishings. Our commitment to quality, 
              service, and attention to detail sets us apart.
            </p>
            
            <ul className="space-y-4 mb-10">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </span>
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            <Button asChild variant="premium" size="lg">
              <Link to="/about">
                Learn More About Us
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-background p-8 rounded-sm shadow-soft text-center">
              <span className="font-serif text-5xl lg:text-6xl font-medium text-accent block mb-2">
                25+
              </span>
              <span className="text-sm text-muted-foreground">Years Experience</span>
            </div>
            <div className="bg-background p-8 rounded-sm shadow-soft text-center">
              <span className="font-serif text-5xl lg:text-6xl font-medium text-accent block mb-2">
                10K+
              </span>
              <span className="text-sm text-muted-foreground">Happy Customers</span>
            </div>
            <div className="bg-background p-8 rounded-sm shadow-soft text-center">
              <span className="font-serif text-5xl lg:text-6xl font-medium text-accent block mb-2">
                100%
              </span>
              <span className="text-sm text-muted-foreground">Custom Made</span>
            </div>
            <div className="bg-background p-8 rounded-sm shadow-soft text-center">
              <span className="font-serif text-5xl lg:text-6xl font-medium text-accent block mb-2">
                5★
              </span>
              <span className="text-sm text-muted-foreground">Average Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
