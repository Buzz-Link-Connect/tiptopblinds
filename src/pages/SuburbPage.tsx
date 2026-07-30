import { Link, useParams, Navigate } from "@/lib/router-compat";
import { ArrowRight, Check, MapPin, Phone, Star } from "lucide-react";
import { useEffect, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getSuburbBySlug } from "@/data/serviceAreas";
import { productCategories } from "@/data/products";
import BrochureLeadCapture from "@/components/BrochureLeadCapture";
import ShowroomDistanceBlock from "@/components/ShowroomDistanceBlock";
import NearbySuburbsBlock from "@/components/NearbySuburbsBlock";
import SuburbBreadcrumb from "@/components/SuburbBreadcrumb";
import SuburbFAQ from "@/components/SuburbFAQ";
import { getSuburbTestimonials } from "@/data/testimonials";
import TestimonialCard from "@/components/TestimonialCard";
import { getSuburbGeo, SHOWROOM_GEO } from "@/data/suburbCoordinates";

const SuburbPage = () => {
  const { suburb: suburbSlug } = useParams();
  
  const suburb = suburbSlug ? getSuburbBySlug(suburbSlug) : undefined;
  
  // Memoize testimonials so they don't change on re-renders
  const testimonials = useMemo(() => getSuburbTestimonials(), []);

  // JSON-LD Structured Data & Meta Tags
  useEffect(() => {
    if (!suburb) return;

    const siteUrl = "https://tiptopblinds.com.au";
    const pageUrl = `${siteUrl}/service-areas/${suburb.slug}`;
    const businessId = `${siteUrl}/#business`;
    const localBranchId = `${pageUrl}#localbusiness`;
    const suburbGeo = getSuburbGeo(suburb.slug);

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        // Parent business — Clayton showroom
        {
          "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
          "@id": businessId,
          "name": "Tip Top Blinds",
          "description": `Family-owned blinds, curtains, shutters & awnings showroom in Clayton, servicing ${suburb.name} and across south-east Melbourne for over 65 years.`,
          "url": `${siteUrl}/`,
          "telephone": "(03) 9544 4999",
          "email": "info@tiptopblinds.com.au",
          "image": `${siteUrl}/og-image.jpg`,
          "logo": `${siteUrl}/og-image.jpg`,
          "address": { "@type": "PostalAddress", "streetAddress": "46-50 Buckland Street", "addressLocality": "Clayton", "addressRegion": "VIC", "postalCode": "3168", "addressCountry": "AU" },
          "geo": { "@type": "GeoCoordinates", "latitude": SHOWROOM_GEO.latitude, "longitude": SHOWROOM_GEO.longitude },
          "hasMap": "https://www.google.com/maps?cid=14086312263263680400",
          "priceRange": "$$",
          "currenciesAccepted": "AUD",
          "paymentAccepted": "Cash, Credit Card, EFT",
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "17:00" },
            { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "13:00" },
          ],
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.3", "reviewCount": "200", "bestRating": "5" },
          "sameAs": [
            "https://www.facebook.com/tiptopblinds",
            "https://www.instagram.com/tiptopblinds",
            "https://www.google.com/maps?cid=14086312263263680400",
          ],
        },
        // Suburb-specific service-area branch
        {
          "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
          "@id": localBranchId,
          "name": `Tip Top Blinds — Servicing ${suburb.name}`,
          "description": `Window furnishings shop servicing ${suburb.name} ${suburb.postcode} and the wider ${suburb.region} area. Blinds, curtains, shutters and awnings supplied and installed from our Clayton showroom. Free in-home measure & quote.`,
          "url": pageUrl,
          "telephone": "(03) 9544 4999",
          "image": `${siteUrl}/og-image.jpg`,
          "parentOrganization": { "@id": businessId },
          "address": { "@type": "PostalAddress", "streetAddress": "46-50 Buckland Street", "addressLocality": "Clayton", "addressRegion": "VIC", "postalCode": "3168", "addressCountry": "AU" },
          "geo": { "@type": "GeoCoordinates", "latitude": suburbGeo.latitude, "longitude": suburbGeo.longitude },
          "hasMap": `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${suburb.name} VIC ${suburb.postcode}`)}`,
          "areaServed": [
            { "@type": "City", "name": suburb.name, "containedInPlace": { "@type": "AdministrativeArea", "name": "Victoria" }, "address": { "@type": "PostalAddress", "addressLocality": suburb.name, "addressRegion": "VIC", "postalCode": suburb.postcode, "addressCountry": "AU" } },
            { "@type": "GeoCircle", "geoMidpoint": { "@type": "GeoCoordinates", "latitude": suburbGeo.latitude, "longitude": suburbGeo.longitude }, "geoRadius": suburbGeo.radiusMeters },
          ],
          "priceRange": "$$",
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.3", "reviewCount": "200", "bestRating": "5" },
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "17:00" },
            { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "13:00" },
          ],
        },
        // Service Schema
        {
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          "name": `Window Furnishings in ${suburb.name}`,
          "description": `Professional window furnishings supply and installation in ${suburb.name}, VIC ${suburb.postcode}. Free measure and quote available for blinds, curtains, shutters and awnings.`,
          "provider": { "@id": localBranchId },
          "areaServed": [
            { "@type": "City", "name": suburb.name, "postalCode": suburb.postcode, "addressRegion": "VIC", "addressCountry": "AU" },
            { "@type": "GeoCircle", "geoMidpoint": { "@type": "GeoCoordinates", "latitude": suburbGeo.latitude, "longitude": suburbGeo.longitude }, "geoRadius": suburbGeo.radiusMeters },
          ],
          "serviceType": "Window Furnishings",
          "category": "Home Improvement",
          "availableChannel": {
            "@type": "ServiceChannel",
            "serviceUrl": pageUrl,
            "servicePhone": "(03) 9544 4999",
            "availableLanguage": "en-AU",
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Window Furnishing Products",
            "itemListElement": productCategories.map((cat, index) => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": `${cat.name} in ${suburb.name}`
              },
              "position": index + 1
            }))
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
              "item": "https://tiptopblinds.com.au/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Service Areas",
              "item": "https://tiptopblinds.com.au/service-areas"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": suburb.name,
              "item": `https://tiptopblinds.com.au/service-areas/${suburb.slug}`
            }
          ]
        },
        // FAQPage Schema
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": `Do you service ${suburb.name}?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `Yes, we provide professional window furnishings services throughout ${suburb.name} and the wider ${suburb.region} area. We offer free in-home measure and quote services.`
              }
            },
            {
              "@type": "Question",
              "name": `What products are available in ${suburb.name}?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `We offer a full range of window furnishings in ${suburb.name} including blinds (roller, venetian, vertical, roman), curtains (sheer, blockout, S-fold), plantation shutters, and outdoor awnings.`
              }
            },
            {
              "@type": "Question",
              "name": `How do I get a quote in ${suburb.name}?`,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": `Simply contact us to book a free in-home consultation. Our experts will visit your ${suburb.name} home, take measurements, and provide a no-obligation quote tailored to your needs.`
              }
            }
          ]
        }
      ]
    };

    // Create and inject script
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'suburb-jsonld';
    script.textContent = JSON.stringify(jsonLd);

    // Remove existing script if present
    const existingScript = document.getElementById('suburb-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    document.head.appendChild(script);

    // Update meta tags
    document.title = `Blinds, Curtains & Awnings Shop ${suburb.name} ${suburb.postcode} | Tip Top Blinds`;
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        `Looking for a blinds, curtains, shutters or awnings shop near ${suburb.name}? Tip Top Blinds — Melbourne's local window furnishings store. Free measure & quote. Call (03) 9544 4999.`
      );
    }

    // Update OG tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', `Window Furnishings in ${suburb.name} | Tip Top Blinds`);
    }

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', `Premium blinds, curtains, shutters & awnings in ${suburb.name}. Free measure & quote, professional installation.`);
    }

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', `https://tiptopblinds.com.au/service-areas/${suburb.slug}`);
    }

    // Cleanup on unmount
    return () => {
      const scriptToRemove = document.getElementById('suburb-jsonld');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [suburb]);
  
  if (!suburb) {
    return <Navigate to="/service-areas" replace />;
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="pt-24 md:pt-28">
        <SuburbBreadcrumb suburbName={suburb.name} suburbSlug={suburb.slug} />
      </div>

      {/* Hero */}
      <section className="pt-8 pb-16 md:pt-10 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-accent mb-4">
              <MapPin className="w-4 h-4" />
              <span className="label-uppercase">{suburb.region}</span>
            </div>
            <h1 className="heading-display text-foreground mb-6">
              Blinds, Curtains, Shutters & Awnings Shop in {suburb.name}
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
                <a href="tel:0395444999">
                  <Phone className="w-4 h-4 mr-2" />
                  (03) 9544 4999
                </a>
              </Button>
              <BrochureLeadCapture suburb={suburb.name} sourcePage={`suburb-${suburb.slug}`} />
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

      {/* Showroom Distance (Local SEO) */}
      <SuburbFAQ suburbName={suburb.name} suburbSlug={suburb.slug} region={suburb.region} />

      <ShowroomDistanceBlock suburb={suburb} shopLabel="Window Furnishings Shop" productKeyword="blinds, curtains and shutters" />

      {/* Nearby Suburbs (Internal Linking SEO) */}
      <NearbySuburbsBlock suburb={suburb} productLabel="Window Furnishings" />
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Customer Reviews</span>
            <h2 className="heading-section text-foreground mb-4">
              Trusted by Melbourne Homeowners
            </h2>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <p className="text-muted-foreground">Based on 500+ verified reviews</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} variant="compact" />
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
