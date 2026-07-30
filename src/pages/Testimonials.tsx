import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Star, ExternalLink } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { allTestimonials } from "@/data/testimonials";
import TestimonialCard from "@/components/TestimonialCard";

const Testimonials = () => {
  useEffect(() => {
    document.title = "Customer Reviews | 5-Star Rated | Tip Top Blinds Melbourne";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Read verified customer reviews of Tip Top Blinds Melbourne. 5-star rated on Google. See why Melbourne homeowners trust us.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Customer Reviews | 5-Star Rated | Tip Top Blinds Melbourne");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Read verified customer reviews of Tip Top Blinds Melbourne. 5-star rated on Google. See why Melbourne homeowners trust us.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/testimonials");
    const s = document.createElement("script"); s.type = "application/ld+json"; s.id = "testimonials-jsonld";
    s.textContent = JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://tiptopblinds.com.au"},{"@type":"ListItem","position":2,"name":"Testimonials","item":"https://tiptopblinds.com.au/testimonials"}]},{"@type":"WebPage","name":"Customer Reviews | Tip Top Blinds Melbourne","description":"Read verified customer reviews. 5-star rated on Google.","url":"https://tiptopblinds.com.au/testimonials","about":{"@type":"LocalBusiness","@id":"https://tiptopblinds.com.au/#business"}}]});
    document.head.appendChild(s);
    return () => { document.getElementById("testimonials-jsonld")?.remove(); document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne"; };
  }, []);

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
          <a
            href="https://www.google.com/maps/place/Tip+Top+Blinds/@-37.9222,145.1194,17z/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-background rounded-full shadow-xs border border-border hover:shadow-md transition-shadow"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-sm font-medium text-foreground">4.3 ★ on Google</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
          </a>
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
              <span className="font-serif text-5xl font-medium text-accent block mb-2">15,000+</span>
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
