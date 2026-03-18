import { Link } from "react-router-dom";
import { ArrowRight, Star, ExternalLink } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { allTestimonials } from "@/data/testimonials";
import TestimonialCard from "@/components/TestimonialCard";

const Testimonials = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Customer Stories</span>
          <h1 className="heading-display text-foreground mb-6">
            What Our Clients Say
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            Don't just take our word for it. Hear from the homeowners who have 
            trusted us to transform their spaces.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allTestimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="font-serif text-5xl font-medium text-accent block mb-2">4.3</span>
              <span className="text-sm text-muted-foreground">Google Rating</span>
            </div>
            <div>
              <span className="font-serif text-5xl font-medium text-accent block mb-2">200+</span>
              <span className="text-sm text-muted-foreground">Google Reviews</span>
            </div>
            <div>
              <span className="font-serif text-5xl font-medium text-accent block mb-2">65+</span>
              <span className="text-sm text-muted-foreground">Years in Business</span>
            </div>
            <div>
              <span className="font-serif text-5xl font-medium text-accent block mb-2">10K+</span>
              <span className="text-sm text-muted-foreground">Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Join Our Happy Customers
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Experience the Tip Top Blinds difference for yourself.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/contact">
              Book Your Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;
