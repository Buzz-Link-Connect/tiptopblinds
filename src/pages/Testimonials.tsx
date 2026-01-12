import { Link } from "react-router-dom";
import { ArrowRight, Star, Quote } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";

const testimonials = [
  {
    quote: "The team at Tip Top Blinds transformed our living spaces with beautiful shutters. The quality is exceptional and the installation was flawless. From the initial consultation to the final fitting, every step was handled professionally. Highly recommend!",
    author: "Sarah Mitchell",
    location: "Mosman, NSW",
    product: "Plantation Shutters",
    rating: 5,
  },
  {
    quote: "Professional from start to finish. The consultant really understood our vision and helped us choose the perfect curtains for our dining room. The fabric quality exceeded our expectations and our home has never looked better.",
    author: "James & Lisa Chen",
    location: "Double Bay, NSW",
    product: "Custom Curtains",
    rating: 5,
  },
  {
    quote: "Outstanding service and premium quality blinds. The whole process was seamless, from measurement to installation. The motorised blinds work perfectly and we love the convenience. Worth every penny.",
    author: "Michael Thompson",
    location: "Paddington, NSW",
    product: "Motorised Roller Blinds",
    rating: 5,
  },
  {
    quote: "We had our entire home fitted with a combination of curtains and blinds. The team was incredibly patient in helping us choose the right products for each room. The results are stunning.",
    author: "Emma & David Wilson",
    location: "Neutral Bay, NSW",
    product: "Curtains & Blinds",
    rating: 5,
  },
  {
    quote: "The awning they installed on our patio has extended our outdoor living space beautifully. It looks great and provides excellent shade. The installers were prompt and professional.",
    author: "Robert Garcia",
    location: "Balmain, NSW",
    product: "Folding Arm Awning",
    rating: 5,
  },
  {
    quote: "After getting quotes from several companies, we chose Tip Top Blinds based on their product range and professionalism. They delivered exactly what they promised. Our shutters are absolutely gorgeous.",
    author: "Jennifer Kang",
    location: "Woollahra, NSW",
    product: "Basswood Shutters",
    rating: 5,
  },
];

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
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-sm shadow-soft"
              >
                <Quote className="w-8 h-8 text-accent/30 mb-4" />
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                
                <p className="text-foreground leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
                
                <div className="border-t border-border pt-4">
                  <p className="font-medium text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                  <p className="text-sm text-accent mt-1">
                    {testimonial.product}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Widget */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="label-uppercase block mb-4">Verified Reviews</span>
            <h2 className="heading-section text-foreground">
              See What Google Says
            </h2>
          </div>
          <GoogleReviewsWidget />
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="font-serif text-5xl font-medium text-accent block mb-2">5.0</span>
              <span className="text-sm text-muted-foreground">Average Rating</span>
            </div>
            <div>
              <span className="font-serif text-5xl font-medium text-accent block mb-2">500+</span>
              <span className="text-sm text-muted-foreground">5-Star Reviews</span>
            </div>
            <div>
              <span className="font-serif text-5xl font-medium text-accent block mb-2">98%</span>
              <span className="text-sm text-muted-foreground">Would Recommend</span>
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
