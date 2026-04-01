import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import TrustIndicators from "@/components/home/TrustIndicators";
import ProductsOverview from "@/components/home/ProductsOverview";
import FeaturedVideoSection from "@/components/home/FeaturedVideoSection";
import ShowroomSection from "@/components/home/ShowroomSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import RecentBlogPosts from "@/components/home/RecentBlogPosts";
import CTASection from "@/components/home/CTASection";
import AwningsOfferPopup from "@/components/AwningsOfferPopup";
import ExitIntentPopup from "@/components/ExitIntentPopup";

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://tiptopblinds.com.au/#business",
      "name": "Tip Top Blinds",
      "description": "Premium blinds, curtains, shutters and awnings supplier and installer in Melbourne's south-east. Over 15 years of experience in quality window furnishings with free measure and quote.",
      "url": "https://tiptopblinds.com.au",
      "telephone": "(03) 9544 4999",
      "image": "https://tiptopblinds.com.au/og-image.jpg",
      "logo": "https://tiptopblinds.com.au/logo.png",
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
        "@type": "GeoCircle",
        "geoMidpoint": {
          "@type": "GeoCoordinates",
          "latitude": -37.9254,
          "longitude": 145.1209
        },
        "geoRadius": "30000"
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
          "dayOfWeek": "Sunday",
          "opens": "09:00",
          "closes": "13:00"
        }
      ],
      "sameAs": [
        "https://www.facebook.com/tiptopblinds",
        "https://www.instagram.com/tiptopblinds"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Window Furnishings",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Roller Blinds" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Sheer Curtains" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Plantation Shutters" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Awnings" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Zipscreen Blinds" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Motorised Blinds" } }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "150",
        "bestRating": "5"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://tiptopblinds.com.au/#website",
      "url": "https://tiptopblinds.com.au",
      "name": "Tip Top Blinds",
      "description": "Premium blinds, curtains, shutters and awnings in Melbourne",
      "publisher": { "@id": "https://tiptopblinds.com.au/#business" }
    },
    {
      "@type": "WebPage",
      "@id": "https://tiptopblinds.com.au/#webpage",
      "url": "https://tiptopblinds.com.au",
      "name": "Tip Top Blinds — Premium Blinds, Curtains & Awnings Melbourne",
      "description": "Melbourne's trusted supplier of premium blinds, curtains, shutters and awnings. Free measure and quote. Showroom in Clayton. Serving all south-east suburbs.",
      "isPartOf": { "@id": "https://tiptopblinds.com.au/#website" },
      "about": { "@id": "https://tiptopblinds.com.au/#business" }
    }
  ]
};

const Index = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(homepageJsonLd);
    script.id = "homepage-jsonld";
    document.head.appendChild(script);
    return () => { document.getElementById("homepage-jsonld")?.remove(); };
  }, []);
  return (
    <Layout>
      <HeroSection />
      <TrustIndicators />
      <ProductsOverview />
      <FeaturedVideoSection />
      <ShowroomSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <RecentBlogPosts />
      <CTASection />
      <AwningsOfferPopup />
      <ExitIntentPopup />
    </Layout>
  );
};

export default Index;
