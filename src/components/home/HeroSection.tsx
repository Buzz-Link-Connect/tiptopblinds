import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-living-room.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Elegant living room with premium window furnishings"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 lg:px-8 pt-24">
        <div className="max-w-2xl">
          <span className="label-uppercase inline-block mb-6 animate-fade-up">
            Premium Window Furnishings
          </span>
          
          <h1 className="heading-display text-foreground mb-6 animate-fade-up-delay-1">
            Beautifully Crafted Window Furnishings for Exceptional Homes
          </h1>
          
          <p className="text-body-lg mb-10 max-w-xl animate-fade-up-delay-2">
            Transform your living spaces with bespoke blinds, curtains, shutters, 
            and awnings. Expertly measured, custom made, and professionally installed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-3">
            <Button asChild variant="premium" size="xl">
              <Link to="/contact">
                Book a Free Measure & Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl">
              <Link to="/products">Explore Our Range</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
