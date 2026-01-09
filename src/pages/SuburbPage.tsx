import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getSuburbBySlug } from "@/data/serviceAreas";
import { productCategories } from "@/data/products";

const SuburbPage = () => {
  const { suburb: suburbSlug } = useParams();
  
  const suburb = suburbSlug ? getSuburbBySlug(suburbSlug) : undefined;
  
  if (!suburb) {
    return <Navigate to="/service-areas" replace />;
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-accent mb-4">
              <MapPin className="w-4 h-4" />
              <span className="label-uppercase">{suburb.region}</span>
            </div>
            <h1 className="heading-display text-foreground mb-6">
              Window Furnishings in {suburb.name}
            </h1>
            <p className="text-body-lg mb-8">
              {suburb.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="premium" size="lg">
                <Link to="/contact">
                  Book Free Measure in {suburb.name}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="lg">
                <a href="tel:1300123456">
                  <Phone className="w-4 h-4 mr-2" />
                  1300 123 456
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Available */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Our Products</span>
            <h2 className="heading-section text-foreground mb-4">
              Available in {suburb.name}
            </h2>
            <p className="text-body max-w-2xl mx-auto">
              Explore our full range of premium window furnishings, all available with free measure and quote in {suburb.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {productCategories.map((category) => (
              <div key={category.slug} className="bg-secondary rounded-sm overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full aspect-video object-cover"
                />
                <div className="p-6">
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    {category.name} in {suburb.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {category.tagline}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {category.subProducts.slice(0, 3).map((sp) => (
                      <li key={sp.slug} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                        <Link 
                          to={`/service-areas/${suburb.slug}/${sp.slug}`}
                          className="text-foreground hover:text-accent transition-colors"
                        >
                          {sp.name} in {suburb.name}
                        </Link>
                      </li>
                    ))}
                    {category.subProducts.length > 3 && (
                      <li className="text-sm text-muted-foreground pl-6">
                        + {category.subProducts.length - 3} more options
                      </li>
                    )}
                  </ul>
                  <Button asChild variant="premiumOutline" size="sm" className="w-full">
                    <Link to={`/products/${category.slug}`}>
                      View All {category.name}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="heading-section text-foreground mb-4">
              Why {suburb.name} Residents Choose Us
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Free Home Consultation",
                description: `Our experts visit your ${suburb.name} home to measure, advise, and provide a no-obligation quote.`,
              },
              {
                title: "Local Installation Team",
                description: `Professional installation by our experienced team servicing the ${suburb.region} area.`,
              },
              {
                title: "Premium Quality",
                description: "Australian-made products with warranties you can trust for lasting quality.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-6">
                <h3 className="font-serif text-lg font-medium text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Ready for Your Free Consultation in {suburb.name}?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book your complimentary in-home measure and quote today. No obligation, just expert advice.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/contact">
              Book Free Measure & Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default SuburbPage;
