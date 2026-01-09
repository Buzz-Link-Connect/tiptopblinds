import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getSuburbBySlug, getAllSuburbs } from "@/data/serviceAreas";
import { productCategories } from "@/data/products";

// Helper to get all sub-products with their category
export const getAllSubProducts = () => {
  return productCategories.flatMap(category => 
    category.subProducts.map(subProduct => ({
      ...subProduct,
      categorySlug: category.slug,
      categoryName: category.name,
    }))
  );
};

const SuburbProductPage = () => {
  const { suburb: suburbSlug, product: productSlug } = useParams();
  
  const suburb = suburbSlug ? getSuburbBySlug(suburbSlug) : undefined;
  
  // Find the product across all categories
  let subProduct = null;
  let category = null;
  
  for (const cat of productCategories) {
    const found = cat.subProducts.find(sp => sp.slug === productSlug);
    if (found) {
      subProduct = found;
      category = cat;
      break;
    }
  }
  
  if (!suburb || !subProduct || !category) {
    return <Navigate to="/service-areas" replace />;
  }

  // Get related products from the same category (excluding current)
  const relatedProducts = category.subProducts
    .filter(sp => sp.slug !== productSlug)
    .slice(0, 3);

  // Get nearby suburbs for internal linking
  const allSuburbs = getAllSuburbs();
  const nearbySuburbs = allSuburbs
    .filter(s => s.region === suburb.region && s.slug !== suburb.slug)
    .slice(0, 4);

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
              {subProduct.name} in {suburb.name}
            </h1>
            <p className="text-body-lg mb-8">
              Looking for premium {subProduct.name.toLowerCase()} in {suburb.name}? 
              We provide expert consultation, professional installation, and quality craftsmanship 
              for homeowners throughout {suburb.region}. Get a free measure and quote today.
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

      {/* Product Details */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="bg-secondary rounded-sm overflow-hidden">
              <img 
                src={category.image} 
                alt={`${subProduct.name} in ${suburb.name}`}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <span className="label-uppercase block mb-4">About {subProduct.name}</span>
              <h2 className="heading-section text-foreground mb-6">
                Premium {subProduct.name} for {suburb.name} Homes
              </h2>
              <p className="text-body mb-8">
                {subProduct.description}
              </p>
              
              <h3 className="font-serif text-lg font-medium text-foreground mb-4">
                Key Features
              </h3>
              <ul className="space-y-3 mb-8">
                {subProduct.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-body">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button asChild variant="premium" size="lg">
                <Link to="/contact">
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal For Section */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Perfect For</span>
            <h2 className="heading-section text-foreground mb-4">
              Ideal Spaces for {subProduct.name}
            </h2>
            <p className="text-body max-w-2xl mx-auto">
              Our {subProduct.name.toLowerCase()} are perfect for various spaces in your {suburb.name} home.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {subProduct.idealFor.map((ideal, index) => (
              <div key={index} className="bg-background p-6 rounded-sm text-center">
                <Check className="w-6 h-6 text-accent mx-auto mb-3" />
                <span className="font-serif text-foreground">{ideal}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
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
                description: `Our experts visit your ${suburb.name} home to measure, advise, and provide a no-obligation quote for ${subProduct.name.toLowerCase()}.`,
              },
              {
                title: "Local Installation Team",
                description: `Professional installation by our experienced team servicing the ${suburb.region} area.`,
              },
              {
                title: "Premium Quality",
                description: `Australian-made ${subProduct.name.toLowerCase()} with warranties you can trust for lasting quality.`,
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

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="label-uppercase block mb-4">More Options</span>
              <h2 className="heading-section text-foreground mb-4">
                Other {category.name} in {suburb.name}
              </h2>
              <p className="text-body max-w-2xl mx-auto">
                Explore more {category.name.toLowerCase()} options available for your {suburb.name} home.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((related) => (
                <Link 
                  key={related.slug}
                  to={`/service-areas/${suburb.slug}/${related.slug}`}
                  className="group bg-background p-6 rounded-sm hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-serif text-lg font-medium text-foreground mb-2 group-hover:text-accent transition-colors">
                    {related.name} in {suburb.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {related.description}
                  </p>
                  <span className="text-accent text-sm flex items-center">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Also Available In (Nearby Suburbs) */}
      {nearbySuburbs.length > 0 && (
        <section className="section-padding">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="label-uppercase block mb-4">Nearby Areas</span>
              <h2 className="heading-section text-foreground mb-4">
                {subProduct.name} Also Available In
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {nearbySuburbs.map((nearbySuburb) => (
                <Link 
                  key={nearbySuburb.slug}
                  to={`/service-areas/${nearbySuburb.slug}/${productSlug}`}
                  className="bg-secondary px-6 py-3 rounded-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {subProduct.name} in {nearbySuburb.name}
                </Link>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button asChild variant="premiumOutline" size="sm">
                <Link to="/service-areas">
                  View All Service Areas
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Ready for Your Free Consultation in {suburb.name}?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book your complimentary in-home measure and quote for {subProduct.name.toLowerCase()} today. No obligation, just expert advice.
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

export default SuburbProductPage;
