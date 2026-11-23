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
import MelbourneSEOSection from "@/components/MelbourneSEOSection";

import { ExitIntentPopup } from "@/components/LazyPopups";

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://tiptopblinds.com.au/#business",
      "name": "Tiptop Blinds",
      "description": "Premium blinds, curtains, shutters and awnings supplier and installer in Melbourne's south-east. Over 15 years of experience in quality window furnishings with free measure and quote.",
      "url": "https://tiptopblinds.com.au",
      "telephone": "(03) 9544 4999",
      "image": "https://tiptopblinds.com.au/og-image.jpg",
      "logo": "https://tiptopblinds.com.au/logo.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "46–50 Buckland Street",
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
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday"],
          "opens": "08:30",
          "closes": "17:00"
        }, {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Friday",
          "opens": "08:30",
          "closes": "15:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Sunday",
          "opens": "09:30",
          "closes": "12:30"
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
      "name": "Tiptop Blinds",
      "description": "Premium blinds, curtains, shutters and awnings in Melbourne",
      "publisher": { "@id": "https://tiptopblinds.com.au/#business" }
    },
    {
      "@type": "WebPage",
      "@id": "https://tiptopblinds.com.au/#webpage",
      "url": "https://tiptopblinds.com.au",
      "name": "Tiptop Blinds — Premium Blinds, Curtains & Awnings Melbourne",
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
      <MelbourneSEOSection
        keyword="Custom Blinds Melbourne"
        heading="Custom blinds in Melbourne — what they cost, how long they take, and whether they're worth it"
        pagePath="/"
        tldr="Custom blinds in Melbourne typically cost $150–$600 per window installed, depending on style (roller, roman, venetian, blockout) and motorisation. Tip Top Blinds manufactures every blind to the millimetre in our Clayton factory, measures and fits in-house, and delivers in 2–4 weeks — backed by a 5-year warranty and 65+ years in business."
        takeaways={[
          "Average price per window: $150–$280 (basic roller), $250–$450 (blockout/sunscreen), $400–$900 (custom roman or motorised)",
          "Whole-home pricing: a 4-bedroom Melbourne home typically lands between $3,500 and $9,000 fully measured and installed",
          "Lead time: 2–4 weeks standard, 7–10 working days for property-settlement rush jobs",
          "Custom vs off-the-shelf (Bunnings, IKEA, Spotlight): custom fits the exact opening, lasts 3–4× longer, and includes professional install",
          "Free in-home measure across every Melbourne suburb — no obligation, no high-pressure sales",
          "Factory-direct pricing — typically 20–30% below retail chains like Wynstan or ABC Blinds",
        ]}
        comparison={{
          heading: "Custom blinds vs. ready-made (Bunnings, IKEA, Spotlight)",
          rows: [
            { feature: "Fits your exact window", tiptop: "Made to the millimetre", generic: "Closest standard size only" },
            { feature: "Fabric & colour choice", tiptop: "200+ fabrics, 80+ colours", generic: "8–15 standard options" },
            { feature: "Lifespan", tiptop: "10–20 years", generic: "3–5 years typical" },
            { feature: "Installation", tiptop: "Included — our team", generic: "DIY (your time, your risk)" },
            { feature: "Warranty", tiptop: "5 years parts & labour", generic: "1 year, parts only" },
            { feature: "Cost per window", tiptop: "$150–$600 installed", generic: "$40–$150 (you install)" },
          ],
        }}
        faqs={[
          { question: "How much do custom blinds cost in Melbourne?", answer: "Most Melbourne homes pay $150–$600 per window installed. Basic blockout roller blinds sit around $180–$280, sunscreen roller blinds $200–$350, custom roman blinds $400–$700, and motorised options add roughly $200–$350 per window. A typical 4-bedroom home with 15–20 windows comes in between $3,500 and $9,000 fully installed at factory-direct pricing." },
          { question: "Are custom blinds worth it compared to Bunnings or IKEA?", answer: "For most Melbourne homeowners, yes. Off-the-shelf blinds from Bunnings, IKEA, or Spotlight only come in standard sizes — they leave gaps, let in light, and rarely last more than 3–5 years. Custom blinds are made to the millimetre, last 10–20 years, and include professional installation. The price gap (custom is roughly 2–3× the cost) is usually recovered in lifespan alone, and the fit and finish are visibly superior in higher-end homes." },
          { question: "How long do custom blinds take to make and install?", answer: "From the free in-home measure to install is typically 2–4 weeks. Because we manufacture in our Clayton factory rather than importing from overseas, we can turn around property-settlement rush jobs in 7–10 working days when needed. Most retail chains quote 4–8 weeks because their orders ship from interstate or offshore." },
          { question: "Are custom blinds expensive?", answer: "They cost more than DIY options from Bunnings ($40–$150) but less than people assume — typically $150–$600 per window installed at factory-direct pricing. Tip Top Blinds prices direct from our Clayton factory, which usually undercuts retail chains like Wynstan and ABC Blinds by 20–30%. We provide a written quote at the free in-home measure so you see the number before committing." },
          { question: "Do custom blinds include installation?", answer: "Yes — all Tip Top Blinds quotes include measure, manufacture, and professional installation by our own employed installers (not subcontractors). This avoids the DIY hassle of drilling brackets straight, levelling chains, and trimming bottom rails — and it's why our 5-year warranty covers both parts and workmanship." },
          { question: "How do I get a quote for custom blinds in Melbourne?", answer: "Three ways: (1) book a free in-home measure and we come to you anywhere across Melbourne, (2) visit our Clayton showroom 7 days a week to touch fabrics and get instant pricing, or (3) submit your house plans and we'll prepare a quote without an appointment. All three are free and obligation-free." },
        ]}
        pillarLink={{
          href: "/custom-blinds-melbourne",
          label: "Read the full Custom Blinds Melbourne cost & buying guide",
        }}
      />

      <CTASection />
      
      <ExitIntentPopup />
    </Layout>
  );
};

export default Index;
