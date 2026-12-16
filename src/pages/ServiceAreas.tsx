import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { serviceRegions } from "@/data/serviceAreas";
import BrochureLeadCapture from "@/components/BrochureLeadCapture";
import { rollerProjectSuburbs } from "@/data/rollerProjects";

const ServiceAreas = () => {
  const areaGroups = [
    { name: "South-East Melbourne", regions: ["clayton-surrounds", "glen-waverley-surrounds", "chadstone-surrounds", "dandenong-surrounds"] },
    { name: "Bayside", regions: ["moorabbin-surrounds", "cheltenham-surrounds"], extraSlugs: ["brighton", "hampton", "sandringham", "beaumaris"] },
    { name: "Inner East", regions: ["inner-east"] },
    { name: "Mornington Peninsula", regions: [], extraSlugs: ["mount-eliza"] },
  ].map((group) => ({
    ...group,
    suburbs: serviceRegions.flatMap((region) => region.suburbs).filter((suburb) =>
      group.regions.includes(serviceRegions.find((region) => region.suburbs.some((item) => item.slug === suburb.slug))?.slug ?? "") || group.extraSlugs?.includes(suburb.slug)
    ).filter((suburb) => !(group.name !== "Bayside" && ["brighton", "hampton", "sandringham", "beaumaris"].includes(suburb.slug))),
  }));
  useEffect(() => {
    document.title = "Blinds & Curtains Across Melbourne | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Tip Top Blinds serves all Melbourne suburbs. Free measure & quote across south-east Melbourne. Professional installation guaranteed.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Blinds & Curtains Across Melbourne | Tiptop Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Tiptop Blinds serves all Melbourne suburbs. Free measure & quote across south-east Melbourne. Professional installation guaranteed.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/service-areas");
    
    return () => {  document.title = "Tiptop Blinds | Roller Blinds, Curtains & Awnings Melbourne"; };
  }, []);

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://tiptopblinds.com.au"},{"@type":"ListItem","position":2,"name":"Service Areas","item":"https://tiptopblinds.com.au/service-areas"}]},{"@type":"WebPage","name":"Service Areas Melbourne","description":"Tip Top Blinds serves all Melbourne suburbs with free measure and quote.","url":"https://tiptopblinds.com.au/service-areas","isPartOf":{"@id":"https://tiptopblinds.com.au/#website"},"about":{"@type":"LocalBusiness","@id":"https://tiptopblinds.com.au/#business"}}]}) }} />
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Service Areas</span>
          <h1 className="heading-display text-foreground mb-6">
            Serving All of Melbourne
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto mb-8">
            Based in Clayton, Victoria, Tip Top Blinds provides premium window furnishings 
            to homes and businesses across all of Melbourne. Our expert consultants offer free 
            in-home measure and quote services throughout the metropolitan area.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="premium" size="lg">
              <Link to="/contact">
                Book Free Measure
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="lg">
              <a href="tel:0395444999">
                <Phone className="w-4 h-4 mr-2" />
                (03) 9544 4999
              </a>
            </Button>
            <BrochureLeadCapture sourcePage="service-areas" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <h2 className="heading-section text-foreground mb-6">Local Help from Our Clayton Team</h2>
          <div className="space-y-5 text-body">
            <p>Choosing window furnishings is easier when advice is based on the room, the window and the way you use the space. Our consultants visit homes across Melbourne with samples, measure each opening and explain the practical differences between blinds, curtains, shutters, awnings and motorised options.</p>
            <p>The 45 suburb guides below cover our strongest local service areas. South-east Melbourne includes Clayton, Oakleigh, Glen Waverley, Chadstone, Dandenong and surrounding suburbs. Bayside covers Moorabbin, Highett, Cheltenham, Mentone, Parkdale and Mordialloc. Our inner-east area includes Balwyn, Camberwell, Hawthorn, Kew, Malvern, Toorak and Caulfield. We also travel down the Mornington Peninsula to Mount Eliza.</p>
            <p>These lists do not limit the service. Tip Top Blinds works across metropolitan Melbourne, so contact us if your suburb is not shown. We can confirm whether a home appointment is available and help you choose the most useful next step.</p>
          </div>
        </div>
      </section>

      {/* Visit Our Showroom */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="bg-primary rounded-sm p-8 md:p-12 text-center lg:text-left">
              <MapPin className="w-10 h-10 text-accent mx-auto lg:mx-0 mb-4" />
              <h2 className="heading-section text-primary-foreground mb-4">
                Visit Our Clayton Showroom
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-6">
                Experience our full range of blinds, curtains, shutters and awnings. 
                Our expert team is ready to help you find the perfect window furnishings.
              </p>
              <address className="not-italic text-primary-foreground/80 mb-6">
                <strong className="text-primary-foreground">Tip Top Blinds</strong><br />
                46–50 Buckland Street, Clayton VIC 3168
              </address>
              <Button asChild variant="brass">
                <a 
                  href="https://maps.google.com/?q=46%E2%80%9350+Buckland+Street+Clayton+VIC+3168" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Get Directions
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
            
            {/* Google Maps Embed */}
            <div className="rounded-sm overflow-hidden shadow-lg h-[350px] lg:h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3147.165015899409!2d145.13017597631398!3d-37.92657524049462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad66b2a0c2c399f%3A0xd8a81f13dbfc0fae!2sTipTop%20Blinds!5e0!3m2!1sen!2sau!4v1767882488834!5m2!1sen!2sau"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tip Top Blinds Clayton Showroom Location"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <h2 className="heading-section text-foreground mb-6">How the Free Measure Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div><h3 className="font-serif text-xl font-medium mb-3">Book a Visit</h3><p className="text-body">Tell us your suburb, the rooms you are working on and the result you want. We arrange a suitable time for a consultant to visit.</p></div>
            <div><h3 className="font-serif text-xl font-medium mb-3">Compare and Measure</h3><p className="text-body">We bring samples, check the light and privacy needs, and measure every window included in the quote. You can ask questions before choosing.</p></div>
            <div><h3 className="font-serif text-xl font-medium mb-3">Receive Your Quote</h3><p className="text-body">You receive a written, itemised quote with no obligation. Orders are made to measure in our Clayton factory and professionally installed.</p></div>
          </div>
        </div>
      </section>

      {/* Service Regions */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Areas We Service</span>
            <h2 className="heading-section text-foreground">
              Find Your Suburb
            </h2>
          </div>
          
          <div className="space-y-12">
             {areaGroups.map((region) => (
               <div key={region.name}>
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-5 h-5 text-accent" />
                   <h3 className="font-serif text-xl font-medium text-foreground">{region.name}</h3>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {region.suburbs.map((suburb) => (
                    <Link
                      key={suburb.slug}
                      to={`/service-areas/${suburb.slug}`}
                      className="group p-4 bg-background rounded-sm hover:bg-background/80 transition-colors border border-border"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-foreground group-hover:text-accent transition-colors text-sm">
                            {suburb.name}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {suburb.postcode}
                          </p>
                        </div>
                        <ArrowRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roller blind projects by suburb */}
      <section className="section-padding" aria-labelledby="roller-suburbs-heading">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Roller Blinds</span>
            <h2 id="roller-suburbs-heading" className="heading-section text-foreground">Roller Blind Projects by Suburb</h2>
            <p className="text-body max-w-2xl mx-auto mt-4">Suburbs where you can see roller blinds we have made and installed.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {rollerProjectSuburbs.map((suburb) => (
              <Link key={suburb.path} to={suburb.path} className="group p-4 bg-background rounded-sm border border-border">
                <h3 className="font-medium text-foreground group-hover:text-accent transition-colors text-sm">Roller Blinds {suburb.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{suburb.projects.length === 1 ? "1 project" : `${suburb.projects.length} projects`}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Don't See Your Suburb?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Contact us to check if we service your area. We may be able to accommodate 
            locations just outside our standard service zone.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/contact">
              Contact Us Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceAreas;
