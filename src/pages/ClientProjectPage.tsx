import { Link } from "@/lib/router-compat";
import { ArrowLeft, ArrowRight, Check, MapPin } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import RollerQuoteCTA from "@/components/roller/RollerQuoteCTA";
import { caseStudies, caseStudySummary, type CaseStudy } from "@/data/projectCaseStudies";

const SITE = "https://tiptopblinds.com.au";

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <div><span className="label-uppercase block mb-2">{label}</span><h2 className="text-2xl font-light text-foreground">{title}</h2></div>
      <div className="min-w-0 space-y-5">{children}</div>
    </section>
  );
}

export default function ClientProjectPage({ project }: { project: CaseStudy }) {
  const position = caseStudies.findIndex((item) => item.id === project.id);
  const next = caseStudies[(position + 1) % caseStudies.length];
  const url = `${SITE}/projects/case-studies/${project.id}`;
  const summary = caseStudySummary(project);
  const images = project.media?.filter((m) => m.kind !== "video") ?? [];
  const videos = project.media?.filter((m) => m.kind === "video") ?? [];
  const locationLine = project.address
    ? `${project.address}, ${project.suburb} VIC${project.postcode ? ` ${project.postcode}` : ""}`
    : `${project.suburb}, Melbourne VIC`;
  const facts = [
    { label: "Suburb", value: `${project.suburb}, VIC` },
    project.address && { label: "Location", value: locationLine },
    { label: "Project type", value: project.type },
    project.client && { label: "Customer", value: project.client },
    project.builder && { label: "Builder / architect", value: project.builder },
    project.architect && { label: "Architect", value: project.architect },
    project.completed && { label: "Completed", value: project.completed },
    project.price && { label: "Investment", value: project.price },
  ].filter(Boolean) as { label: string; value: string }[];
  const fullText = [
    ...(project.challenge ?? []),
    ...(project.solution ?? []),
    ...(project.story ?? []),
    ...(project.sections?.flatMap((section) => section.paragraphs) ?? []),
    ...(project.result ? [project.result] : []),
  ].join("\n\n");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork", "@id": `${url}#project`, name: project.title, url, abstract: summary,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        text: fullText,
        ...(project.completed && { dateCreated: project.completedDate ?? project.completed }),
        ...(images.length && { image: images.map((m) => (m.src.startsWith("http") ? m.src : SITE + m.src)) }),
        locationCreated: { "@type": "Place", name: locationLine, address: { "@type": "PostalAddress", ...(project.address && { streetAddress: project.address }), addressLocality: project.suburb, addressRegion: "VIC", ...(project.postcode && { postalCode: project.postcode }), addressCountry: "AU" } },
        creator: { "@type": "LocalBusiness", name: "Tiptop Blinds", url: SITE },
        mentions: project.products.map((p) => ({ "@type": "Product", name: p.name, ...(p.detail && { description: p.detail }), ...(p.href && { url: SITE + p.href }), brand: { "@type": "Brand", name: p.brand ?? "Tiptop Blinds" } })),
        // Keep all clips on the project; the sitewide normaliser retains one top-level entity per type.
        ...(videos.length && { video: videos.map((v) => ({ "@type": "VideoObject", name: v.alt, description: v.alt, contentUrl: v.src.startsWith("http") ? v.src : SITE + v.src, ...(v.poster && { thumbnailUrl: v.poster.startsWith("http") ? v.poster : SITE + v.poster }), uploadDate: project.completedDate ?? project.completed ?? "2024-12-11" })) }),
        ...(project.testimonial && { review: { "@type": "Review", reviewBody: project.testimonial.quote, author: { "@type": "Person", name: project.testimonial.name } } }),
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/projects` },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ] },
    ],
  };

  return <Layout>
    <article>
      <header className="pt-32 pb-10 md:pt-40">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <nav aria-label="Breadcrumb" className="label-uppercase mb-6 flex gap-2"><Link to="/projects">Projects</Link><span aria-hidden="true">/</span><span>{project.type}</span></nav>
          <h1 className="heading-display text-foreground mb-5">{project.title}</h1>
          <p className="mb-10 flex items-center gap-2 text-body text-muted-foreground"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />{locationLine}</p>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-border py-6">
            {facts.map((d) => <div key={d.label} className="min-w-0"><dt className="label-uppercase mb-2">{d.label}</dt><dd className="text-body text-foreground">{d.value}</dd></div>)}
          </dl>
        </div>
      </header>

      {images[0] && <div className="container mx-auto px-6 lg:px-8 max-w-6xl mb-10"><img src={images[0].src} alt={images[0].alt} loading="eager" fetchPriority="high" decoding="async" className="w-full aspect-[4/5] md:aspect-[16/9] object-cover object-[50%_30%] rounded-sm" /></div>}

      <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
        <aside aria-label="Project summary" className="mb-6 rounded-sm bg-secondary/40 p-6 md:p-8">
          <span className="label-uppercase block mb-3">At a glance</span>
          <p className="text-lg text-foreground">{summary}</p>
        </aside>

        {project.challenge && <Section label="The brief" title="What they needed">{project.challenge.map((t) => <p key={t} className="text-body">{t}</p>)}</Section>}
        {project.solution && <Section label="Our solution" title="What we did">{project.solution.map((t) => <p key={t} className="text-body">{t}</p>)}</Section>}
        {project.story && <Section label="The project" title="What they needed and what we did">{project.story.map((t) => <p key={t} className="text-body">{t}</p>)}</Section>}
        {project.sections?.map((section) => <Section key={section.title} label="Our solution" title={section.title}>{section.paragraphs.map((t) => <p key={t} className="text-body">{t}</p>)}</Section>)}

        <Section label="Installed" title="Products we used">
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.products.map((p) => <li key={p.name} className="flex items-start gap-3 rounded-sm border border-border p-4">
              <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                {p.href ? <Link to={p.href} className="text-foreground underline underline-offset-4">{p.name}</Link> : <span className="text-foreground">{p.name}</span>}
                {p.detail && <p className="text-sm text-muted-foreground mt-1">{p.detail}</p>}
              </div>
            </li>)}
          </ul>
        </Section>

        {project.price && <Section label="Pricing" title="Project investment"><p className="text-2xl font-light text-foreground">{project.price}</p>{project.priceNote && <p className="text-body">{project.priceNote}</p>}<p className="text-sm text-muted-foreground">Every project is different. Book a free measure and quote for exact pricing.</p></Section>}
        {project.result && <Section label="The result" title="How it turned out"><p className="text-body">{project.result}</p></Section>}
        {project.testimonial && <Section label="Client feedback" title="In their words"><blockquote className="text-xl font-light text-foreground">“{project.testimonial.quote}”</blockquote><p className="text-sm text-muted-foreground">— {project.testimonial.name}</p></Section>}

        {(images.length > 1 || videos.length > 0) && <section className="border-t border-border py-10" aria-labelledby="project-gallery-title">
          <span className="label-uppercase block mb-2">Gallery</span>
          <h2 id="project-gallery-title" className="text-2xl font-light text-foreground mb-6">Photos and video</h2>
          {videos.length > 0 && <div className="grid grid-cols-1 sm:grid-cols-2 items-start gap-6 mb-6">
            {videos.map((v) => <div key={v.src} className="aspect-[9/16] w-full overflow-hidden rounded-sm bg-secondary">
              <video src={v.src} poster={v.poster} autoPlay muted loop playsInline preload="metadata" className="block w-full h-full object-contain" aria-label={v.alt} />
            </div>)}
          </div>}
          {images.length > 1 && <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
            {images.slice(1).map((m) => <img key={m.src} src={m.src} alt={m.alt} loading="lazy" className="w-full aspect-[9/16] object-cover rounded-sm" />)}
          </div>}
        </section>}

        <section className="border-t border-border py-10">
          <h2 className="heading-section text-foreground mb-4">{project.ctaTitle ?? `Planning something similar in ${project.suburb}?`}</h2>
          <p className="text-body mb-6">{project.ctaText ?? <>Book a free measure and quote, or <Link to="/showroom" className="underline underline-offset-4 text-foreground">visit our Clayton showroom</Link> to see these products working.</>}</p>
          <RollerQuoteCTA /><Button asChild variant="outline" size="lg" className="mt-4"><Link to="/contact">Contact the team</Link></Button>
        </section>
      </div>

      <nav aria-label="More projects" className="container mx-auto px-6 lg:px-8 max-w-5xl pb-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
        <Button asChild variant="outline"><Link to="/projects"><ArrowLeft className="w-4 h-4 mr-2" />All Projects</Link></Button>
        {next && next.id !== project.id && <Button asChild variant="outline" className="max-w-full h-auto whitespace-normal py-2"><Link to={`/projects/case-studies/${next.id}`}>Next: {next.title}<ArrowRight className="w-4 h-4 ml-2" /></Link></Button>}
      </nav>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </Layout>;
}
