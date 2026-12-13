import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCollage, { CollageImage } from "@/components/projects/ProjectImageCollage";

const IMG = "/projects/highett-townhouses";
const HERO = `${IMG}/highett-townhouses-8.jpg`;

const facadeImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-7.jpg`, alt: "Highett townhouse façade view", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-9.jpg`, alt: "Sheer curtains visible from the street", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-6.jpg`, alt: "Front entry detail", orientation: "portrait" },
];

const livingImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-16.jpg`, alt: "Open-plan living with S-fold sheer curtains", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-18.jpg`, alt: "Living area with black aluminium windows", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-15.jpg`, alt: "Dining area sheer curtain detail", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-13.jpg`, alt: "Living detail", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-10.jpg`, alt: "Joinery and curtain stack", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-12.jpg`, alt: "Kitchen with diffused natural light", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-17.jpg`, alt: "Living perspective", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-20.jpg`, alt: "Open-plan area overview", orientation: "portrait" },
];

const masterImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-26.jpg`, alt: "Master bedroom double curtain system", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-27.jpg`, alt: "Master suite sheer + blockout detail", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-25.jpg`, alt: "Master bedroom interior", orientation: "portrait" },
];

const consistencyImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-30.jpg`, alt: "Bedroom with wall-to-wall sheer curtain", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-28.jpg`, alt: "Retreat space sheer curtain", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-1.jpg`, alt: "Bedroom with highlight window and sheer", orientation: "landscape" },
];

const bathroomImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-5.jpg`, alt: "Bathroom finishes", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-4.jpg`, alt: "Wet area design detail", orientation: "portrait" },
  { src: `${IMG}/highett-townhouses-22.jpg`, alt: "Bathroom fixtures", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-29.jpg`, alt: "Bathroom interior", orientation: "landscape" },
];

const outdoorImages: CollageImage[] = [
  { src: `${IMG}/highett-townhouses-32.jpg`, alt: "Covered alfresco area", orientation: "landscape" },
  { src: `${IMG}/highett-townhouses-34.jpg`, alt: "Garden and outdoor entertaining", orientation: "landscape" },
];

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="heading-section text-foreground mb-6"
  >
    {children}
  </motion.h2>
);

const Body = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-body mb-6"
  >
    {children}
  </motion.p>
);

const PAGE_URL = "https://tiptopblinds.com.au/projects/residential/13a-telford-highett";
const PAGE_TITLE = "Highett Townhouses Sheer Curtains | Tip Top Blinds";
const PAGE_DESC = "Explore Highett Townhouses — a boutique two-townhouse project in Highett, Melbourne, featuring S-fold sheer curtains, double curtain systems and tailored blockout solutions by Tiptop Blinds.";
const PAGE_KEYWORDS = "Highett townhouse project, sheer curtains Highett, S-fold curtains Melbourne, double curtain system, blockout curtains, window furnishings Bayside, Tiptop Blinds projects, residential window treatments Melbourne";
const HERO_FULL = `https://tiptopblinds.com.au${HERO}`;

const setMeta = (selector: string, attr: string, value: string) => {
  let el = document.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (!el) {
    if (selector.startsWith('link')) {
      el = document.createElement('link');
      const relMatch = selector.match(/rel="([^"]+)"/);
      if (relMatch) (el as HTMLLinkElement).rel = relMatch[1];
    } else {
      el = document.createElement('meta');
      const nameMatch = selector.match(/name="([^"]+)"/);
      const propMatch = selector.match(/property="([^"]+)"/);
      if (nameMatch) (el as HTMLMetaElement).name = nameMatch[1];
      if (propMatch) (el as HTMLMetaElement).setAttribute('property', propMatch[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const telfordFaqs = [
  {
    "question": "What window furnishings were used at Highett Townhouses?",
    "answer": "The project features wall-to-wall S-fold sheer curtains throughout the living areas and bedrooms, double curtain systems (sheer plus blockout) in the master suites, and a single lined curtain solution in a bedroom with fluted glass for a clean, consistent finish."
  },
  {
    "question": "What is a double curtain system?",
    "answer": "A double curtain system uses two tracks: a sheer curtain at the front for daytime privacy and softness, and a blockout lining curtain behind it for room darkening at night. During the day the lining stacks neatly behind the sheer to keep the window unobstructed."
  },
  {
    "question": "Why are S-fold sheer curtains used in modern townhouses?",
    "answer": "S-fold sheers create uniform, architectural waves that recess seamlessly into joinery. They diffuse natural light, soften black aluminium window frames, and visually enhance the height and width of open-plan living spaces."
  },
  {
    "question": "Does Tiptop Blinds work on developer and townhouse projects in Melbourne?",
    "answer": "Yes. Tiptop Blinds regularly supplies and installs premium window furnishings for boutique developments, townhouses and custom homes across Melbourne's south-east and bayside suburbs including Highett, Hampton, Brighton, Sandringham and Bentleigh."
  },
  {
    "question": "Where are these Highett townhouses located?",
    "answer": "This boutique two-townhouse development is located in Highett, Victoria, in Melbourne's bayside region."
  }
];

const TelfordHighettPage = () => {
  useEffect(() => {
    setMeta('meta[name="description"]', 'content', PAGE_DESC);
    setMeta('meta[name="keywords"]', 'content', PAGE_KEYWORDS);
    setMeta('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large, max-snippet:-1');
    setMeta('meta[name="author"]', 'content', 'Tiptop Blinds');
    setMeta('link[rel="canonical"]', 'href', PAGE_URL);

    // Open Graph
    setMeta('meta[property="og:type"]', 'content', 'article');
    setMeta('meta[property="og:title"]', 'content', PAGE_TITLE);
    setMeta('meta[property="og:description"]', 'content', PAGE_DESC);
    setMeta('meta[property="og:url"]', 'content', PAGE_URL);
    setMeta('meta[property="og:image"]', 'content', HERO_FULL);
    setMeta('meta[property="og:image:alt"]', 'content', 'Highett Townhouses boutique townhouse with sheer curtains');
    setMeta('meta[property="og:site_name"]', 'content', 'Tiptop Blinds');
    setMeta('meta[property="og:locale"]', 'content', 'en_AU');

    // Twitter
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', PAGE_TITLE);
    setMeta('meta[name="twitter:description"]', 'content', PAGE_DESC);
    setMeta('meta[name="twitter:image"]', 'content', HERO_FULL);

    // Geo
    setMeta('meta[name="geo.region"]', 'content', 'AU-VIC');
    setMeta('meta[name="geo.placename"]', 'content', 'Highett, Melbourne');
    setMeta('meta[name="geo.position"]', 'content', '-37.9447;145.0419');
    setMeta('meta[name="ICBM"]', 'content', '-37.9447, 145.0419');
  }, []);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img loading="eager" fetchPriority="high" decoding="async"
          src={HERO}
          alt="Highett Townhouses — boutique townhouse development"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-6 lg:px-8 pb-12 md:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="label-uppercase block mb-4 text-white/80">Residential Project</span>
              <h1 className="heading-display text-white">
                Highett <em className="font-serif not-italic">Townhouses</em>
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <Body>
              A boutique development of two high-end, contemporary townhouses, this project was designed to deliver a refined, turnkey living experience. Every detail was carefully considered—from architectural finishes to interior styling—with window furnishings playing a key role in elevating both aesthetics and functionality.
            </Body>
            <Body>
              The developer, who built the homes to live in one and sell the other, invested in premium, design-led solutions throughout. The result is a cohesive, luxurious feel where each space is enhanced by thoughtful light control, privacy, and visual softness.
            </Body>
          </div>
        </div>
      </section>

      {/* A COHESIVE STREET PRESENCE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Cohesive Street Presence</SectionHeading>
            <Body>
              From the façade, a consistent and elegant look is achieved through sheer curtains visible across every window. This creates a soft, inviting exterior while maintaining privacy and allowing natural light to filter through.
            </Body>
          </div>
          <ProjectImageCollage images={facadeImages} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              In the master bedrooms of both Townhouse A and Townhouse B, a double curtain system has been installed—however, only the sheer is visible externally. The blockout lining is cleverly designed to stack back neatly behind the plaster, preserving the clean architectural lines while delivering superior room darkening when needed.
            </Body>
          </div>
        </div>
      </section>

      {/* LIVING SPACES */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Living Spaces That Feel Larger, Lighter, and More Refined</SectionHeading>
            <Body>
              The heart of each home features a stunning open-plan living and dining area, framed by a wall-to-wall S-fold sheer curtain. Designed to recess seamlessly into the joinery, the curtain stacks away effortlessly, maintaining the integrity of the space.
            </Body>
            <Body>
              Set against striking black aluminium windows, the sheer curtain softens the architecture, diffuses natural light, and provides daytime privacy—while acting as an elegant backdrop that draws you in from the moment you step through the front door. The S-fold design enhances the sense of height and width, making the space feel even more expansive.
            </Body>
          </div>
          <ProjectImageCollage images={livingImages} />
        </div>
      </section>

      {/* MASTER SUITE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Premium Comfort in the Master Suite</SectionHeading>
            <Body>
              The master bedrooms showcase a high-end double curtain solution. A sheer curtain sits at the front, with a blockout lining curtain positioned behind it, closer to the window.
            </Body>
            <Body>
              During the day, the lining disappears neatly behind the sheer, revealing the full window and maintaining a light, open feel. At night, it delivers exceptional room darkening—offering both luxury and practicality for future homeowners.
            </Body>
          </div>
          <ProjectImageCollage images={masterImages} />
        </div>
      </section>

      {/* CONSISTENCY */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Consistency Across Every Room</SectionHeading>
            <Body>
              A seamless design language continues throughout the home. The retreat and additional bedrooms are all fitted with wall-to-wall sheer curtains, creating a calm and cohesive aesthetic.
            </Body>
            <Body>
              In one bedroom featuring fluted glass for built-in privacy, a customised approach was taken. Instead of layering products, a single lined curtain was installed—using the same sheer fabric, backed with blockout lining on one track. This maintains visual consistency with the rest of the home while avoiding unnecessary bulk.
            </Body>
          </div>
          <ProjectImageCollage images={consistencyImages} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              In one of the bedrooms, a wall-to-wall sheer curtain was used despite the narrow highlight window, creating a softer aesthetic that makes the space feel larger and more refined. A blockout roller blind sits behind, providing privacy and room darkening at night.
            </Body>
          </div>
        </div>
      </section>

      {/* BATHROOMS */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Considered Detail in Every Wet Area</SectionHeading>
            <Body>
              The fully appointed bathrooms and wet areas in this beautiful development have been thoughtfully designed with a focus on quality, comfort, and timeless style. While there are no window furnishings in these spaces, the carefully selected finishes, fixtures, and layout details make them a standout feature worth highlighting.
            </Body>
          </div>
          <ProjectImageCollage images={bathroomImages} />
        </div>
      </section>

      {/* OUTDOOR */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Indoor–Outdoor Connection</SectionHeading>
            <Body>
              The outdoor spaces are designed to seamlessly extend the living areas, with a covered alfresco creating a comfortable indoor-outdoor connection. Flowing from the main living zone into the garden, these areas offer a perfect balance of relaxation and functionality for everyday living and entertaining.
            </Body>
          </div>
          <ProjectImageCollage images={outdoorImages} />
        </div>
      </section>

      {/* TIPTOP DIFFERENCE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <SectionHeading>The Tiptop Difference</SectionHeading>
            <Body>
              This project is a showcase of how thoughtful window furnishings can transform a space—enhancing architecture, improving liveability, and adding tangible value to a property.
            </Body>
            <Body>
              From façade consistency to tailored solutions in each room, every detail was designed to complement the home and deliver a premium finish worthy of a high-end development.
            </Body>
          </div>
        </div>
      </section>

      <section className="section-padding"><div className="container mx-auto px-6 lg:px-8 max-w-4xl"><SectionHeading>Frequently Asked Questions</SectionHeading><Accordion type="single" collapsible>{telfordFaqs.map((faq, index) => <AccordionItem key={faq.question} value={`faq-${index}`}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent className="text-body">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Transform Your Space
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book a complimentary in-home consultation with our design experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/projects/residential">View More Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* JSON-LD: Multi-entity graph for SEO + AEO */}
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": `${PAGE_URL}#article`,
            "headline": "Highett Townhouses — Boutique Townhouse Project",
            "description": PAGE_DESC,
            "image": [HERO_FULL],
            "datePublished": "2024-09-01",
            "dateModified": "2026-04-19",
            "author": { "@type": "Organization", "name": "Tiptop Blinds", "url": "https://tiptopblinds.com.au" },
            "publisher": {
              "@type": "Organization",
              "name": "Tiptop Blinds",
              "logo": { "@type": "ImageObject", "url": "https://tiptopblinds.com.au/logo.png" }
            },
            "mainEntityOfPage": { "@type": "WebPage", "@id": PAGE_URL },
            "about": ["Sheer Curtains", "Double Curtain Systems", "S-fold Curtains", "Blockout Curtains", "Window Furnishings"],
            "keywords": PAGE_KEYWORDS,
            "articleSection": "Residential Projects",
            "locationCreated": {
              "@type": "Place",
              "name": "Highett, Victoria",
              "address": { "@type": "PostalAddress", "addressLocality": "Highett", "addressRegion": "VIC", "addressCountry": "AU" }
            }
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${PAGE_URL}#breadcrumb`,
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" },
              { "@type": "ListItem", "position": 2, "name": "Projects", "item": "https://tiptopblinds.com.au/projects" },
              { "@type": "ListItem", "position": 3, "name": "Residential", "item": "https://tiptopblinds.com.au/projects/residential" },
              { "@type": "ListItem", "position": 4, "name": "Highett Townhouses", "item": PAGE_URL }
            ]
          },
          {
            "@type": "ImageGallery",
            "@id": `${PAGE_URL}#gallery`,
            "name": "Highett Townhouses — Project Gallery",
            "description": "Sheer curtains, double curtain systems and architectural window furnishings throughout a boutique two-townhouse development in Highett.",
            "image": [
              ...facadeImages, ...livingImages, ...masterImages,
              ...consistencyImages, ...bathroomImages, ...outdoorImages
            ].map(img => ({
              "@type": "ImageObject",
              "contentUrl": `https://tiptopblinds.com.au${img.src}`,
              "description": img.alt
            }))
          },
          {
            "@type": "FAQPage",
            "@id": `${PAGE_URL}#faq`,
            "mainEntity": telfordFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } }))
          },
          {
            "@type": "Service",
            "@id": `${PAGE_URL}#service`,
            "serviceType": "Residential Window Furnishing Installation",
            "provider": { "@type": "LocalBusiness", "name": "Tiptop Blinds", "url": "https://tiptopblinds.com.au", "telephone": "(03) 9544 4999" },
            "areaServed": { "@type": "Place", "name": "Highett, Melbourne, VIC" },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Project Window Furnishings",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "S-fold Sheer Curtains" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Double Curtain Systems" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Blockout Roller Blinds" } }
              ]
            }
          }
        ]
      })}} />
    </Layout>
  );
};

export default TelfordHighettPage;
