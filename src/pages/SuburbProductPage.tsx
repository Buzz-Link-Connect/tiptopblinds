import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { useEffect } from "react";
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
  
  // Get related products from the same category (excluding current)
  const relatedProducts = suburb && subProduct && category 
    ? category.subProducts.filter(sp => sp.slug !== productSlug).slice(0, 3)
    : [];

  // Get nearby suburbs for internal linking
  const allSuburbs = getAllSuburbs();
  const nearbySuburbs = suburb 
    ? allSuburbs.filter(s => s.region === suburb.region && s.slug !== suburb.slug).slice(0, 4)
    : [];

  // JSON-LD Structured Data
  useEffect(() => {
    if (!suburb || !subProduct || !category) return;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        // LocalBusiness Schema
        {
          "@type": "LocalBusiness",
          "@id": "https://tiptopblinds.com.au/#business",
          "name": "Tip Top Blinds",
          "description": `Premium ${subProduct.name} supplier and installer in ${suburb.name}, ${suburb.region}. Serving Melbourne's south-east with quality blinds, curtains, shutters and awnings.`,
          "url": `https://tiptopblinds.com.au/service-areas/${suburb.slug}/${productSlug}`,
          "telephone": "(03) 9544 4999",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "46-50 Buckland Street",
            "addressLocality": "Clayton",
            "addressRegion": "VIC",
            "postalCode": "3168",
            "addressCountry": "AU"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": -37.9254,
            "longitude": 145.1209
          },
          "areaServed": {
            "@type": "City",
            "name": suburb.name,
            "postalCode": suburb.postcode
          },
          "priceRange": "$$",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "17:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Saturday",
              "opens": "09:00",
              "closes": "13:00"
            }
          ]
        },
        // Service Schema
        {
          "@type": "Service",
          "@id": `https://example.com/service-areas/${suburb.slug}/${productSlug}#service`,
          "name": `${subProduct.name} in ${suburb.name}`,
          "description": `Professional ${subProduct.name.toLowerCase()} supply and installation in ${suburb.name}, VIC ${suburb.postcode}. Free measure and quote available.`,
          "provider": {
            "@id": "https://example.com/#business"
          },
          "areaServed": {
            "@type": "City",
            "name": suburb.name,
            "postalCode": suburb.postcode,
            "addressRegion": "VIC",
            "addressCountry": "AU"
          },
          "serviceType": subProduct.name,
          "category": category.name,
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": `${subProduct.name} Options`,
            "itemListElement": subProduct.features.map((feature, index) => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": feature
              },
              "position": index + 1
            }))
          }
        },
        // Product Schema
        {
          "@type": "Product",
          "@id": `https://example.com/service-areas/${suburb.slug}/${productSlug}#product`,
          "name": `${subProduct.name} - ${suburb.name}`,
          "description": subProduct.description,
          "category": category.name,
          "brand": {
            "@type": "Brand",
            "name": "Premium Window Furnishings"
          },
          "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock",
            "areaServed": {
              "@type": "City",
              "name": suburb.name
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "priceCurrency": "AUD"
            }
          }
        },
        // BreadcrumbList Schema
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://example.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Service Areas",
              "item": "https://example.com/service-areas"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": suburb.name,
              "item": `https://example.com/service-areas/${suburb.slug}`
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": subProduct.name,
              "item": `https://example.com/service-areas/${suburb.slug}/${productSlug}`
            }
          ]
        },
        // FAQPage Schema
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": `Do you install ${subProduct.name.toLowerCase()} in ${suburb.name}?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `Yes, we provide professional ${subProduct.name.toLowerCase()} installation throughout ${suburb.name} and the wider ${suburb.region} area. We offer free in-home measure and quote services.`
              }
            },
            {
              "@type": "Question",
              "name": `How much do ${subProduct.name.toLowerCase()} cost in ${suburb.name}?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `${subProduct.name} prices vary based on window size, fabric choice, and features. Contact us for a free, no-obligation quote tailored to your ${suburb.name} home.`
              }
            },
            {
              "@type": "Question",
              "name": `What types of ${subProduct.name.toLowerCase()} do you offer?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `We offer a wide range of ${subProduct.name.toLowerCase()} with features including: ${subProduct.features.slice(0, 3).join(', ')}. All products are custom-made to your specifications.`
              }
            }
          ]
        }
      ]
    };

    // Create and inject script
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'suburb-product-jsonld';
    script.textContent = JSON.stringify(jsonLd);

    // Remove existing script if present
    const existingScript = document.getElementById('suburb-product-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    document.head.appendChild(script);

    // Update meta tags
    document.title = `${subProduct.name} in ${suburb.name} | Premium Window Furnishings`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        `Premium ${subProduct.name.toLowerCase()} for ${suburb.name} homes. Free measure & quote, professional installation, quality guaranteed. Serving ${suburb.region}.`
      );
    }

    // Cleanup on unmount
    return () => {
      const scriptToRemove = document.getElementById('suburb-product-jsonld');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [suburb, subProduct, category, productSlug]);

  if (!suburb || !subProduct || !category) {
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
                <a href="tel:0395444999">
                  <Phone className="w-4 h-4 mr-2" />
                  (03) 9544 4999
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
