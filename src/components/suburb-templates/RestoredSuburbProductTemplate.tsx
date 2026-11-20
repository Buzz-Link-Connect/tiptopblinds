import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { ArrowRight, MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ResponsiveImage from "@/components/ResponsiveImage";
import type { RestoredSuburbProduct } from "@/data/restoredSuburbProducts";
import type { Suburb } from "@/data/serviceAreas";
import { suburbSeoProfiles } from "@/data/suburbSeoContent";
import sheerHero from "@/assets/sheer-curtains/hero-banner.jpg?responsive";
import rollerHero from "@/assets/roller-blinds/hero-mobile.jpg?responsive";
import romanHero from "@/assets/products/roman-blinds.jpg?responsive";
import venetianHero from "@/assets/venetian-blinds/venetian-blinds-quality-blinds.jpg?responsive";
import showroomPicture from "@/assets/showroom-hero.jpg?responsive";

const heroPictures = { "sheer-curtains": sheerHero, "roller-blinds": rollerHero, "roman-blinds": romanHero, "venetian-blinds": venetianHero, "vertical-blinds": showroomPicture };

export default function RestoredSuburbProductTemplate({ page, suburb }: { page: RestoredSuburbProduct; suburb: Suburb }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const picture = heroPictures[page.product as keyof typeof heroPictures];
  const distance = suburbSeoProfiles.find((p) => p.slug === suburb.slug)?.distanceFromShowroom;
  return (
    <Layout>
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-primary">
        <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 10 }} style={{ scale: heroScale }}>
          <ResponsiveImage picture={picture} alt={page.product === "vertical-blinds" ? "Tiptop Blinds Clayton showroom" : `${page.name} from the Tiptop Blinds product collection`} loading="eager" fetchPriority="high" wrapperClassName="block w-full h-full" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/40" />
        </motion.div>
        <motion.div className="relative z-10 text-center px-6 max-w-5xl" style={{ opacity: heroOpacity }}>
          <div className="flex items-center justify-center gap-2 text-primary-foreground mb-6"><MapPin className="w-4 h-4" /><span className="label-uppercase">{suburb.name} · {suburb.postcode}</span></div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-primary-foreground uppercase">{page.name} in {suburb.name}</h1>
          <div className="mt-8"><Button asChild variant="premium" size="lg"><Link to="/contact">Book Free Measure & Quote<ArrowRight className="w-4 h-4 ml-2" /></Link></Button></div>
        </motion.div>
      </section>
      <div className="container mx-auto px-6 lg:px-8 py-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <Link to="/">Home</Link><span>›</span><Link to="/service-areas">Service Areas</Link><span>›</span><Link to={`/service-areas/${suburb.slug}`}>{suburb.name}</Link><span>›</span><span aria-current="page">{page.name}</span>
        </nav>
      </div>
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <span className="label-uppercase block mb-4">{page.name} · {suburb.name}</span>
          <h2 className="heading-section text-foreground mb-6">Made-to-measure {page.name.toLowerCase()} for your home</h2>
          <p className="text-body mb-6">{page.introduction}</p>
          <p className="text-body">Explore our <Link to={page.productHref} className="underline">{page.name.toLowerCase()} range</Link> and book a free measure and quote in {suburb.name} {suburb.postcode}. See our <Link to={`/service-areas/${suburb.slug}`} className="underline">{suburb.name} service area</Link> for the other window furnishings available locally.</p>
        </div>
      </section>
      {page.sections.map((section, index) => (
        <section key={section.heading} className={`section-padding ${index % 2 === 0 ? "bg-secondary/30" : ""}`}>
          <div className="container mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className={index % 2 === 0 ? "lg:order-2" : ""}><ResponsiveImage picture={index === 0 ? picture : showroomPicture} alt={index === 0 ? "Window furnishings from the Tiptop Blinds product collection" : "Tiptop Blinds Clayton showroom"} wrapperClassName="block w-full aspect-[4/3] lg:aspect-[3/4] overflow-hidden" className="w-full h-full object-cover" /></div>
            <div><h2 className="heading-section text-foreground mb-6">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-body mb-6">{paragraph}</p>)}</div>
          </div>
        </section>
      ))}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <img src={page.project.image} alt={page.project.name} width={1600} height={1067} loading="lazy" decoding="async" className="w-full h-auto object-contain" />
          <div><span className="label-uppercase block mb-4">Real Work Nearby</span><h2 className="heading-section text-foreground mb-6">{page.project.name}</h2><p className="text-body mb-6">{page.project.note}</p><Button asChild variant="premiumOutline"><Link to={page.project.href}>View Project<ArrowRight className="w-4 h-4 ml-2" /></Link></Button></div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <h2 className="heading-section text-foreground mb-6">Visit our Clayton showroom</h2>
          <p className="text-body mb-6">Our factory and showroom at 46–50 Buckland Street, Clayton VIC 3168 is {distance} from {suburb.name}. This is an approximate distance; your starting address and route affect the trip. Compare window furnishings in person, or arrange a free measure and quote at home.</p>
          <div className="flex flex-wrap gap-4"><Button asChild variant="premium"><Link to="/showroom">Visit Our Showroom<ArrowRight className="w-4 h-4 ml-2" /></Link></Button><Button asChild variant="premiumOutline"><Link to="/contact">Book Free Measure & Quote</Link></Button></div>
        </div>
      </section>
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl"><h2 className="heading-section text-foreground mb-8">{page.name} in {suburb.name}: FAQs</h2>
          <Accordion type="single" collapsible>{page.faqs.map((faq, index) => <AccordionItem key={faq.question} value={`faq-${index}`}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent forceMount className="data-[state=closed]:hidden"><p className="text-body">{faq.answer}</p></AccordionContent></AccordionItem>)}</Accordion>
        </div>
      </section>
      <section className="section-padding bg-primary"><div className="container mx-auto px-6 lg:px-8 text-center"><h2 className="heading-section text-primary-foreground mb-6">Ready for your free measure in {suburb.name}?</h2><p className="text-primary-foreground mb-8">Book a free in-home measure and quote. We can check the windows, compare suitable options and answer your questions.</p><Button asChild variant="premiumOutline" size="lg"><Link to="/contact">Book Free Measure & Quote<ArrowRight className="w-4 h-4 ml-2" /></Link></Button></div></section>
    </Layout>
  );
}