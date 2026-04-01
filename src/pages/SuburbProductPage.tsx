import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check, MapPin, Phone, Star, Home, Shield, Truck } from "lucide-react";
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getSuburbBySlug, getAllSuburbs } from "@/data/serviceAreas";
import { productCategories } from "@/data/products";
import { getSuburbProductContent } from "@/data/suburbSeoContent";
import BrochureLeadCapture from "@/components/BrochureLeadCapture";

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
  
  // Get suburb-specific SEO content
  const seoContent = suburbSlug && productSlug 
    ? getSuburbProductContent(suburbSlug, productSlug) 
    : null;

  // Get related products from the same category (excluding current)
  const relatedProducts = suburb && subProduct && category 
    ? category.subProducts.filter(sp => sp.slug !== productSlug).slice(0, 3)
    : [];

  // Get nearby suburbs for internal linking
  const allSuburbs = getAllSuburbs();
  const nearbySuburbs = suburb 
    ? allSuburbs.filter(s => s.region === suburb.region && s.slug !== suburb.slug).slice(0, 4)
    : [];

  // Additional suburbs from other regions for broader linking
  const otherRegionSuburbs = suburb
    ? allSuburbs.filter(s => s.region !== suburb.region).slice(0, 4)
    : [];

  // JSON-LD Structured Data
  useEffect(() => {
    if (!suburb || !subProduct || !category) return;

    const siteUrl = "https://tiptopblinds.com.au";

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        // LocalBusiness Schema
        {
          "@type": "LocalBusiness",
          "@id": `${siteUrl}/#business`,
          "name": "Tip Top Blinds",
          "description": `Premium ${subProduct.name} supplier and installer in ${suburb.name}, ${suburb.region}. Serving Melbourne's south-east with quality blinds, curtains, shutters and awnings.`,
          "url": `${siteUrl}/service-areas/${suburb.slug}/${productSlug}`,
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
          "@id": `${siteUrl}/service-areas/${suburb.slug}/${productSlug}#service`,
          "name": `${subProduct.name} in ${suburb.name}`,
          "description": `Professional ${subProduct.name.toLowerCase()} supply and installation in ${suburb.name}, VIC ${suburb.postcode}. Free measure and quote available.`,
          "provider": {
            "@id": `${siteUrl}/#business`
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
          "@id": `${siteUrl}/service-areas/${suburb.slug}/${productSlug}#product`,
          "name": `${subProduct.name} - ${suburb.name}`,
          "description": seoContent?.intro || subProduct.description,
          "category": category.name,
          "brand": {
            "@type": "Brand",
            "name": "Tip Top Blinds"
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
              "item": `${siteUrl}/`
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Service Areas",
              "item": `${siteUrl}/service-areas`
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": suburb.name,
              "item": `${siteUrl}/service-areas/${suburb.slug}`
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": subProduct.name,
              "item": `${siteUrl}/service-areas/${suburb.slug}/${productSlug}`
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
                "text": `Yes, Tip Top Blinds provides professional ${subProduct.name.toLowerCase()} installation throughout ${suburb.name} and the wider ${suburb.region} area. Our showroom in Clayton is ${seoContent?.distanceFromShowroom || 'nearby'}, and we offer free in-home measure and quote services.`
              }
            },
            {
              "@type": "Question",
              "name": `How much do ${subProduct.name.toLowerCase()} cost in ${suburb.name}?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `${subProduct.name} prices in ${suburb.name} vary based on window size, fabric choice, and features like motorisation. Contact us on (03) 9544 4999 for a free, no-obligation quote tailored to your home.`
              }
            },
            {
              "@type": "Question",
              "name": `What types of ${subProduct.name.toLowerCase()} do you offer in ${suburb.name}?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `We offer a comprehensive range of ${subProduct.name.toLowerCase()} for ${suburb.name} homes, with features including: ${subProduct.features.slice(0, 4).join(', ')}. All products are custom-made to your exact specifications and professionally installed.`
              }
            },
            {
              "@type": "Question",
              "name": `Can I visit your showroom to see ${subProduct.name.toLowerCase()} before buying?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `Absolutely! Our Clayton showroom at 46-50 Buckland Street is ${seoContent?.distanceFromShowroom || 'conveniently close to'} ${suburb.name}. Visit us Monday–Friday 9am–5pm or Saturday 9am–1pm to see our full range of ${subProduct.name.toLowerCase()} and get expert advice.`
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
    document.title = `${subProduct.name} ${suburb.name} | Custom ${category.name} Near You | Tip Top Blinds`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        `Premium ${subProduct.name.toLowerCase()} for ${suburb.name} homes. Free measure & quote, professional installation, quality guaranteed. Serving ${suburb.region}. Call (03) 9544 4999.`
      );
    }

    // Update canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${siteUrl}/service-areas/${suburb.slug}/${productSlug}`);

    // Cleanup on unmount
    return () => {
      const scriptToRemove = document.getElementById('suburb-product-jsonld');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [suburb, subProduct, category, productSlug, seoContent]);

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
              <span className="label-uppercase">{suburb.name} · {suburb.postcode}</span>
            </div>
            <h1 className="heading-display text-foreground mb-6">
              {subProduct.name} in {suburb.name}
            </h1>
            <p className="text-body-lg mb-8">
              {seoContent 
                ? seoContent.intro
                : `Looking for premium ${subProduct.name.toLowerCase()} in ${suburb.name}? We provide expert consultation, professional installation, and quality craftsmanship for homeowners throughout ${suburb.region}. Get a free measure and quote today.`
              }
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
              <BrochureLeadCapture suburb={suburb.name} sourcePage={`suburb-product-${suburb.slug}-${productSlug}`} />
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
                alt={`${subProduct.name} installation in ${suburb.name} home`}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <span className="label-uppercase block mb-4">{category.name} · {suburb.name}</span>
              <h2 className="heading-section text-foreground mb-6">
                Premium {subProduct.name} for {suburb.name} Homes
              </h2>
              <p className="text-body mb-6">
                {subProduct.description}
              </p>
              
              {seoContent && (
                <p className="text-body mb-8">
                  {seoContent.localBenefit}
                </p>
              )}
              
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

      {/* Why Popular in This Suburb — only shown for enhanced suburbs */}
      {seoContent && (
        <section className="section-padding bg-muted/30">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <span className="label-uppercase block mb-4 text-center">Local Insight</span>
              <h2 className="heading-section text-foreground mb-6 text-center">
                Why {suburb.name} Homeowners Love {subProduct.name}
              </h2>
              <p className="text-body mb-6">
                {seoContent.whyPopular}
              </p>
              <p className="text-body">
                {seoContent.localContext}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Ideal For Section */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Perfect For</span>
            <h2 className="heading-section text-foreground mb-4">
              Ideal Spaces for {subProduct.name} in {suburb.name}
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
              Why {suburb.name} Residents Choose Tip Top Blinds
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Home,
                title: "Free Home Consultation",
                description: `Our experts visit your ${suburb.name} home to measure, advise, and provide a no-obligation quote for ${subProduct.name.toLowerCase()}. ${seoContent ? `Our showroom is ${seoContent.distanceFromShowroom} from ${suburb.name}.` : ''}`,
              },
              {
                icon: Truck,
                title: "Professional Local Installation",
                description: `Our experienced installation team services ${suburb.name} and the wider ${suburb.region} area. We handle everything from delivery to final fitting.`,
              },
              {
                icon: Shield,
                title: "Quality Guaranteed",
                description: `Every ${subProduct.name.toLowerCase()} installation in ${suburb.name} comes with comprehensive warranties and our commitment to premium Australian-made quality.`,
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 bg-secondary rounded-sm">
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

          {/* Unique Selling Point callout for enhanced suburbs */}
          {seoContent && (
            <div className="mt-8 p-6 bg-accent/10 rounded-sm text-center">
              <p className="text-body font-medium text-foreground">
                {seoContent.uniqueSellingPoint}
              </p>
            </div>
          )}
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
      {(nearbySuburbs.length > 0 || otherRegionSuburbs.length > 0) && (
        <section className="section-padding">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="label-uppercase block mb-4">Nearby Areas</span>
              <h2 className="heading-section text-foreground mb-4">
                {subProduct.name} Also Available In
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {[...nearbySuburbs, ...otherRegionSuburbs].map((nearbySuburb) => (
                <Link 
                  key={nearbySuburb.slug}
                  to={`/service-areas/${nearbySuburb.slug}/${productSlug}`}
                  className="bg-secondary px-6 py-3 rounded-sm hover:bg-accent hover:text-accent-foreground transition-colors text-sm"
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
            Ready for Your Free {subProduct.name} Consultation in {suburb.name}?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book your complimentary in-home measure and quote for {subProduct.name.toLowerCase()} today. No obligation, just expert advice from Melbourne's trusted window furnishing specialists.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Book Free Measure & Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <a href="tel:0395444999">
                <Phone className="w-4 h-4 mr-2" />
                (03) 9544 4999
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SuburbProductPage;
