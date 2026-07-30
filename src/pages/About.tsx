import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowRight, Award, Users, Heart, Ruler } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCalendly } from "@/components/CalendlyPopup";
import CompanyTimeline from "@/components/about/CompanyTimeline";
import YouTubeEmbed from "@/components/YouTubeEmbed";

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "We never compromise on materials or craftsmanship. Every product meets our exacting standards.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your satisfaction is our priority. We listen, advise, and deliver beyond expectations.",
  },
  {
    icon: Heart,
    title: "Passion for Design",
    description: "We love what we do. That passion shows in every window treatment we create.",
  },
  {
    icon: Ruler,
    title: "Precision & Care",
    description: "From measurement to installation, we approach every step with meticulous attention.",
  },
];

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://tiptopblinds.com.au/#organization",
      "name": "Tip Top Blinds",
      "url": "https://tiptopblinds.com.au",
      "logo": "https://tiptopblinds.com.au/logo.png",
      "description": "Premium blinds, curtains, shutters and awnings supplier and installer in Melbourne's south-east. Over 15 years of experience in quality window furnishings.",
      "foundingDate": "1956",
      "telephone": "(03) 9544 4999",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "46-50 Buckland Street",
        "addressLocality": "Clayton",
        "addressRegion": "VIC",
        "postalCode": "3168",
        "addressCountry": "AU"
      },
      "areaServed": {
        "@type": "GeoCircle",
        "geoMidpoint": { "@type": "GeoCoordinates", "latitude": -37.9254, "longitude": 145.1209 },
        "geoRadius": "30000"
      },
      "sameAs": [
        "https://www.facebook.com/tiptopblinds",
        "https://www.instagram.com/tiptopblinds"
      ],
      "knowsAbout": [
        "Roller Blinds", "Sheer Curtains", "Plantation Shutters",
        "Awnings", "Zipscreen Blinds", "Motorised Blinds", "Window Furnishings"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://tiptopblinds.com.au/about/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" },
        { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://tiptopblinds.com.au/about" }
      ]
    },
    {
      "@type": "AboutPage",
      "@id": "https://tiptopblinds.com.au/about/#webpage",
      "url": "https://tiptopblinds.com.au/about",
      "name": "About Tip Top Blinds — Premium Window Furnishings Melbourne",
      "description": "Learn about Tip Top Blinds — Melbourne's trusted supplier of premium blinds, curtains, shutters and awnings since 1956. Quality craftsmanship and customer-focused service.",
      "isPartOf": { "@id": "https://tiptopblinds.com.au/#website" },
      "about": { "@id": "https://tiptopblinds.com.au/#organization" },
      "breadcrumb": { "@id": "https://tiptopblinds.com.au/about/#breadcrumb" }
    }
  ]
};

const About = () => {
  const { openCalendly, CalendlyDialog } = useCalendly();

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(aboutJsonLd);
    script.id = "about-jsonld";
    document.head.appendChild(script);
    return () => { document.getElementById("about-jsonld")?.remove(); };
  }, []);
  useEffect(() => {
    document.title = "About Tip Top Blinds | Melbourne Window Furnishing Experts";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Learn about Tip Top Blinds - Melbourne's trusted window furnishing specialists. Family business with showroom in Clayton. Quality guaranteed.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "About Tip Top Blinds | Melbourne Window Furnishing Experts");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Learn about Tip Top Blinds - Melbourne's trusted window furnishing specialists. Family business with showroom in Clayton. Quality guaranteed.");
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', "https://tiptopblinds.com.au/about");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/about");
    return () => {
      document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne";
      if (ogUrl) ogUrl.setAttribute('content', "https://tiptopblinds.com.au");
    };
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="label-uppercase block mb-4">About Us</span>
            <h1 className="heading-display text-foreground mb-6">
              Crafting Beautiful Spaces Since 1956
            </h1>
            <p className="text-body-lg">
              For over 70 years, Tip Top Blinds has been the trusted choice for 
              discerning homeowners seeking premium window furnishings across Sydney 
              and surrounding areas.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="heading-section text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-body">
                <p>
                  What began as a small family business has grown into one of Sydney's 
                  most respected window furnishing specialists. Our journey started with 
                  a simple belief: every home deserves beautiful, quality window treatments 
                  that stand the test of time.
                </p>
                <p>
                  Today, we continue that tradition with the same values that guided us 
                  from the beginning—exceptional quality, honest advice, and a genuine 
                  commitment to customer satisfaction.
                </p>
                <p>
                  We've had the privilege of transforming thousands of Australian homes, 
                  from harbour-side apartments to sprawling family residences. Each project, 
                  regardless of size, receives our full attention and expertise.
                </p>
              </div>
            </div>
            <div className="bg-secondary p-8 lg:p-12 rounded-sm">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <span className="font-serif text-5xl font-medium text-accent block mb-2">70+</span>
                  <span className="text-sm text-muted-foreground">Years of Experience</span>
                </div>
                <div className="text-center">
                  <span className="font-serif text-5xl font-medium text-accent block mb-2">15,000+</span>
                  <span className="text-sm text-muted-foreground">Homes Transformed</span>
                </div>
                <div className="text-center">
                  <span className="font-serif text-5xl font-medium text-accent block mb-2">50+</span>
                  <span className="text-sm text-muted-foreground">Expert Team Members</span>
                </div>
                <div className="text-center">
                  <span className="font-serif text-5xl font-medium text-accent block mb-2">100%</span>
                  <span className="text-sm text-muted-foreground">Custom Solutions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="label-uppercase block mb-4">Our Values</span>
            <h2 className="heading-section text-foreground">
              What Drives Us Every Day
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-5">
                  <value.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Video */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="label-uppercase block mb-4">Visit Us</span>
              <h2 className="heading-section text-foreground mb-6">
                Explore Our Melbourne Showroom
              </h2>
              <p className="text-body mb-6">
                Step inside our showroom and discover an extensive range of blinds, 
                curtains, shutters, and awnings. Our expert team is ready to help you 
                find the perfect window furnishings for your home.
              </p>
              <p className="text-body mb-8">
                Experience our products firsthand, feel the quality of materials, and 
                get personalised advice from our experienced consultants.
              </p>
              <Button variant="premium" size="lg" onClick={openCalendly}>
                  Book a Showroom Visit
                  <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <YouTubeEmbed
              videoId="8Cy6mUUlt7k"
              title="Visit Melbourne's Best Blinds Showroom"
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <CompanyTimeline />

      {/* Commitment */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-section text-foreground mb-6">
              Our Commitment to You
            </h2>
            <p className="text-body-lg mb-8">
              When you choose Tip Top Blinds, you're choosing more than just window 
              furnishings. You're choosing a partner dedicated to enhancing your home 
              with products that combine beauty, functionality, and lasting quality.
            </p>
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <Button asChild variant="premium" size="lg">
                <Link to="/contact">
                  Start Your Project
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="lg">
                <Link to="/gallery">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <CalendlyDialog />
    </Layout>
  );
};

export default About;
