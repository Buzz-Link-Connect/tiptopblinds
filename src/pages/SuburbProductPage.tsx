import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check, MapPin, Phone, Home, Star } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getSuburbBySlug, getAllSuburbs } from "@/data/serviceAreas";
import { productCategories, getSubProductBySlug, getProductBySlug } from "@/data/products";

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
      {/* Breadcrumb */}
      <section className="pt-28 pb-4 md:pt-36 md:pb-4 bg-background border-b border-border">
        <div className="container mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link to="/service-areas" className="hover:text-foreground transition-colors">Service Areas</Link>
            <span>/</span>
            <Link to={`/service-areas/${suburb.slug}`} className="hover:text-foreground transition-colors">{suburb.name}</Link>
            <span>/</span>
            <span className="text-foreground">{subProduct.name}</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 text-accent mb-4">
              <MapPin className="w-4 h-4" />
              <span className="label-uppercase">{suburb.name}, {suburb.postcode}</span>
            </div>
            <h1 className="heading-display text-foreground mb-6">
              {subProduct.name} in {suburb.name}
            </h1>
            <p className="text-body-lg mb-6">
              Looking for premium {subProduct.name.toLowerCase()} in {suburb.name}? 
              We provide expert consultation, professional installation, and quality craftsmanship 
              for homeowners throughout {suburb.region}. Get a free measure and quote today.
            </p>
            <p className="text-body mb-8">
              {subProduct.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="premium" size="lg">
                <Link to="/contact">
                  Free Quote for {subProduct.name}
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

      {/* Features & Ideal For */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Features */}
            <div>
              <h2 className="heading-section text-foreground mb-6">
                {subProduct.name} Features
              </h2>
              <ul className="space-y-4">
                {subProduct.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-body">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ideal For */}
            <div>
              <h2 className="heading-section text-foreground mb-6">
                Perfect For {suburb.name} Homes
              </h2>
              <p className="text-body mb-6">
                Our {subProduct.name.toLowerCase()} are ideal for various spaces in your {suburb.name} home:
              </p>
              <ul className="space-y-4">
                {subProduct.idealFor.map((ideal, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Home className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-body">{ideal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us for This Product */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="heading-section text-foreground mb-4">
              Why Choose Us for {subProduct.name} in {suburb.name}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Star,
                title: "Expert Consultation",
                description: `Free in-home measure and advice for ${suburb.name} residents.`,
              },
              {
                icon: Check,
                title: "Premium Quality",
                description: `High-quality ${subProduct.name.toLowerCase()} built to last.`,
              },
              {
                icon: Home,
                title: "Professional Install",
                description: "Expert installation by our experienced local team.",
              },
              {
                icon: MapPin,
                title: "Local Service",
                description: `Proudly serving ${suburb.region} from our Clayton showroom.`,
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-6">
                <item.icon className="w-8 h-8 text-accent mx-auto mb-4" />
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
        <section className="section-padding">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="heading-section text-foreground mb-4">
                Other {category.name} in {suburb.name}
              </h2>
              <p className="text-body max-w-2xl mx-auto">
                Explore more {category.name.toLowerCase()} options available in {suburb.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((related) => (
                <Link 
                  key={related.slug}
                  to={`/service-areas/${suburb.slug}/${related.slug}`}
                  className="group bg-secondary p-6 rounded-sm hover:bg-secondary/80 transition-colors"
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
        <section className="section-padding bg-muted/30">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="heading-section text-foreground mb-4">
                {subProduct.name} Also Available In
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {nearbySuburbs.map((nearbySuburb) => (
                <Link 
                  key={nearbySuburb.slug}
                  to={`/service-areas/${nearbySuburb.slug}/${productSlug}`}
                  className="bg-background px-6 py-3 rounded-sm border border-border hover:border-accent hover:text-accent transition-colors"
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
            Get Your Free {subProduct.name} Quote in {suburb.name}
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book your complimentary in-home measure and quote today. 
            Expert advice on {subProduct.name.toLowerCase()} for your {suburb.name} home.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Book Free Measure & Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to={`/products/${category.slug}/${subProduct.slug}`}>
                View {subProduct.name} Details
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SuburbProductPage;
