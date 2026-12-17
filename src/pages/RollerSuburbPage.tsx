import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Link } from "@/lib/router-compat";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import SuburbBreadcrumb from "@/components/SuburbBreadcrumb";
import { ProjectCards } from "@/components/RecentProjects";
import { ROLLER_QUOTE_URL } from "@/lib/rollerQuoteLinks";
import { ROLLER_TYPE_PAGES, rollerProjectSuburbs, type RollerSuburbPage as RollerSuburb } from "@/data/rollerProjects";
import { SHOWROOM_ADDRESS, SHOWROOM_HOURS, SHOWROOM_OPENING_HOURS_SPECIFICATION } from "@/data/showroomHours";
import { SHOWROOM_GEO } from "@/data/suburbCoordinates";

const SITE = "https://tiptopblinds.com.au";

/** Suburb page for places where our published work is roller blinds. Facts come from the case studies. */
export default function RollerSuburbPage({ page }: { page: RollerSuburb }) {
  const pageUrl = `${SITE}${page.path}`;
  const businessId = `${SITE}/#business`;
  const otherSuburbs = rollerProjectSuburbs.filter((suburb) => suburb.path !== page.path);
  const city = { "@type": "City", name: page.name, address: { "@type": "PostalAddress", addressLocality: page.name, ...(page.postcode ? { postalCode: page.postcode } : {}), addressRegion: "VIC", addressCountry: "AU" } };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": businessId,
        name: "Tiptop Blinds",
        description: `Custom roller blinds made in Clayton, with free measure and quote appointments in ${page.name} and across Melbourne.`,
        url: `${SITE}/`,
        telephone: "(03) 9544 4999",
        email: "info@tiptopblinds.com.au",
        image: `${SITE}/og-image.jpg`,
        logo: `${SITE}/og-image.jpg`,
        address: { "@type": "PostalAddress", streetAddress: "46–50 Buckland Street", addressLocality: "Clayton", addressRegion: "VIC", postalCode: "3168", addressCountry: "AU" },
        geo: { "@type": "GeoCoordinates", latitude: SHOWROOM_GEO.latitude, longitude: SHOWROOM_GEO.longitude },
        hasMap: "https://www.google.com/maps?cid=14086312263263680400",
        openingHoursSpecification: SHOWROOM_OPENING_HOURS_SPECIFICATION,
        areaServed: city,
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `Roller Blinds in ${page.name}`,
        description: page.description,
        serviceType: "Roller Blinds",
        url: pageUrl,
        provider: { "@id": businessId },
        areaServed: city,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Roller blind types",
          itemListElement: ROLLER_TYPE_PAGES.map((type, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: { "@type": "Service", name: `${type.name} in ${page.name}`, url: `${SITE}${type.href}` },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${SITE}/service-areas` },
          { "@type": "ListItem", position: 3, name: page.name, item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#projects`,
        name: `Roller blind projects in ${page.name}`,
        numberOfItems: page.projects.length,
        itemListElement: page.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.h1 ?? project.title,
          url: `${SITE}/projects/case-studies/${project.id}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faqs`,
        mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
      },
    ],
  };

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="pt-24 md:pt-28">
        <SuburbBreadcrumb suburbName={page.name} suburbSlug={page.slug} />
      </div>

      <section className="bg-secondary pb-16 pt-8 md:pb-20 md:pt-10">
        <div className="container mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-accent">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span className="label-uppercase">{page.name} VIC{page.postcode ? ` ${page.postcode}` : ""}</span>
            </div>
            <h1 className="heading-display mb-6 text-foreground">Roller Blinds in {page.name}</h1>
            <div className="mb-8 space-y-4">
              {page.intro.map((paragraph, index) => <p key={paragraph} className={index === 0 ? "text-body-lg" : "text-body"}>{paragraph}</p>)}
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="premium" size="lg" className="h-auto min-h-12 max-w-full whitespace-normal">
                <Link to={ROLLER_QUOTE_URL}>Book a Free Measure & Quote <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" /></Link>
              </Button>
              <Button asChild variant="premiumOutline" size="lg">
                <a href="tel:0395444999"><Phone className="mr-2 h-4 w-4" aria-hidden="true" />(03) 9544 4999</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="suburb-projects-heading">
        <div className="container mx-auto max-w-6xl px-6 lg:px-8">
          <span className="label-uppercase mb-3 block">Our work</span>
          <h2 id="suburb-projects-heading" className="heading-section mb-8 text-foreground">
            {page.projects.length === 1 ? `Our roller blind project in ${page.name}` : `Our roller blind projects in ${page.name}`}
          </h2>
          <ProjectCards projects={page.projects} />
          {page.moreProjects.length > 0 && (
            <ul className="mt-8 space-y-3">
              {page.moreProjects.map((project) => (
                <li key={project.href} className="text-body">
                  <Link to={project.href} className="text-foreground underline underline-offset-4">{project.title}</Link>: {project.note}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="section-padding bg-secondary" aria-labelledby="roller-types-heading">
        <div className="container mx-auto max-w-6xl px-6 lg:px-8">
          <span className="label-uppercase mb-3 block">Our range</span>
          <h2 id="roller-types-heading" className="heading-section mb-8 text-foreground">Roller blind types we make for {page.name}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ROLLER_TYPE_PAGES.map((type) => (
              <Link key={type.href} to={type.href} className="group flex min-w-0 flex-col rounded-sm border border-border bg-background p-6">
                <h3 className="mb-3 text-xl font-light text-foreground">{type.name}</h3>
                <p className="mb-4 text-body">{type.note}</p>
                <span className="mt-auto inline-flex items-center text-sm font-medium text-foreground">View {type.name.toLowerCase()} <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="suburb-faq-heading">
        <div className="container mx-auto max-w-3xl px-6 lg:px-8">
          <span className="label-uppercase mb-3 block">Common questions</span>
          <h2 id="suburb-faq-heading" className="heading-section mb-8 text-foreground">Roller blinds in {page.name}: your questions</h2>
          <div className="space-y-7">
            {page.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="mb-2 text-lg font-medium text-foreground">{faq.q}</h3>
                <p className="text-body">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary/30" aria-labelledby="suburb-showroom-heading">
        <div className="container mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="label-uppercase mb-3 block">Showroom</span>
            <h2 id="suburb-showroom-heading" className="heading-section mb-4 text-foreground">Visit our Clayton showroom</h2>
            <p className="mb-6 text-body">See roller blind fabrics and motorised blinds working before you choose.</p>
            <address className="mb-6 not-italic text-body">
              <strong className="text-foreground">Tiptop Blinds</strong><br />
              {SHOWROOM_ADDRESS}<br />
              <a href="tel:0395444999" className="underline underline-offset-4">(03) 9544 4999</a>
            </address>
            <Link to="/showroom" className="inline-flex items-center text-sm font-medium text-foreground underline underline-offset-4">Showroom details and directions <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div>
            <h3 className="label-uppercase mb-4">Opening hours</h3>
            <dl className="divide-y divide-border border-y border-border">
              {SHOWROOM_HOURS.map((hours) => (
                <div key={hours.label} className="flex items-center justify-between gap-4 py-3 text-body">
                  <dt>{hours.label}</dt>
                  <dd className="text-foreground">{hours.display}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {otherSuburbs.length > 0 && (
        <section className="section-padding" aria-labelledby="other-suburbs-heading">
          <div className="container mx-auto max-w-6xl px-6 lg:px-8">
            <h2 id="other-suburbs-heading" className="mb-6 text-2xl font-light text-foreground">Roller blind projects in other suburbs</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {otherSuburbs.map((suburb) => (
                <li key={suburb.path} className="min-w-0">
                  <Link to={suburb.path} className="block rounded-sm border border-border p-4 text-sm font-medium text-foreground">{suburb.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 text-center lg:px-8">
          <h2 className="heading-section mb-6 text-primary-foreground">Planning roller blinds in {page.name}?</h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-primary-foreground/80">Book a free measure and quote. There is no obligation, and every blind is made to measure in our Clayton factory.</p>
          <Button asChild variant="brass" size="xl" className="h-auto min-h-12 max-w-full whitespace-normal">
            <Link to={ROLLER_QUOTE_URL}>Book a Free Measure & Quote <ArrowRight className="ml-2 h-5 w-5 shrink-0" aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
