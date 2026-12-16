import { Link } from "@/lib/router-compat";
import { ArrowLeft, ArrowRight, Check, MapPin } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import RollerQuoteCTA from "@/components/roller/RollerQuoteCTA";
import { ProjectCards } from "@/components/RecentProjects";
import { caseStudies, caseStudyProductCategories, caseStudySummary, relatedCaseStudies, type CaseStudy } from "@/data/projectCaseStudies";
import { learningTopics } from "@/data/learningCentre";
import { caseStudyProductMentions } from "@/lib/productSchema";
import { caseStudyService } from "@/lib/caseStudyService";
import { getRollerSuburbPage } from "@/data/rollerProjects";
import MotorisedRollerBlindsOffer from "@/components/MotorisedRollerBlindsOffer";
import { hasMotorisedRollerBlindsTag } from "@/data/motorisedRollerBlindsOffer";

const SITE = "https://tiptopblinds.com.au";
const CALLBACK_URL = "https://go.tiptopblinds.co/request-a-call-back";

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <div><span className="label-uppercase mb-2 block">{label}</span><h2 className="text-2xl font-light text-foreground">{title}</h2></div>
      <div className="min-w-0 space-y-5">{children}</div>
    </section>
  );
}

const absoluteUrl = (src: string) => src.startsWith("http") ? src : SITE + src;

export default function ClientProjectPage({ project }: { project: CaseStudy }) {
  const position = caseStudies.findIndex((item) => item.id === project.id);
  const next = caseStudies[(position + 1) % caseStudies.length];
  const related = relatedCaseStudies(project);
  const url = `${SITE}/projects/case-studies/${project.id}`;
  const summary = caseStudySummary(project);
  const images = project.media?.filter((m) => m.kind !== "video") ?? [];
  const videos = project.media?.filter((m) => m.kind === "video") ?? [];
  const audience = project.audience ?? "homeowner";
  const isTrade = audience === "trade";
  // The roller quote form only suits projects that include roller blinds.
  const includesRollerBlinds = caseStudyProductCategories(project).includes("roller-blinds");
  const locationLine = project.address
    ? `${project.address}, ${project.suburb} VIC${project.postcode ? ` ${project.postcode}` : ""}`
    : `${project.suburb === "Melbourne" ? "Melbourne" : `${project.suburb}, Melbourne`} VIC${project.postcode ? ` ${project.postcode}` : ""}`;
  const collaboration = [project.architect, project.builder].filter(Boolean).join(" · ");
  const facts = [
    { label: "Suburb", values: [`${project.suburb}, VIC`] },
    ...(project.address ? [{ label: "Location", values: [locationLine] }] : []),
    { label: "Project type", values: [project.type] },
    ...(project.client ? [{ label: "Customer", values: [project.client] }] : []),
    ...(collaboration ? [{ label: "In collaboration with", values: [collaboration] }] : []),
    ...(project.completed ? [{ label: "Completed", values: [project.completed] }] : []),
    ...(project.fabrics?.length ? [{ label: "Fabric", values: project.fabrics.map((item) => `${item.use}: ${item.fabric}`) }] : []),
    ...(project.operation ? [{ label: "Operation", values: [project.operation] }] : []),
    ...(project.highlight ? [{ label: "Notable detail", values: [project.highlight] }] : []),
    ...(project.price ? [{ label: "Investment", values: [project.price] }] : []),
  ];
  const fullText = [
    ...(project.challenge ?? []),
    ...(project.solution ?? []),
    ...(project.story ?? []),
    ...(project.sections?.flatMap((section) => section.paragraphs) ?? []),
    ...(project.result ? [project.result] : []),
  ].join("\n\n");
  const contributors = [project.architect, project.builder, project.client]
    .filter((name): name is string => Boolean(name))
    .map((name) => ({ "@type": "Organization", name }));
  const articles = (project.relatedArticles ?? [])
    .map((slug) => learningTopics.flatMap((topic) => topic.articles).find((article) => article.slug === slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
    .slice(0, 3);
  const processSteps = isTrade
    ? ["Tell us about your windows", "Free measure & quote — at your place or our Clayton showroom", "Made to measure in Clayton", "Installed by our own team"]
    : audience === "commercial"
      ? ["Tell us about your windows", "Free measure & quote — at your place or our Clayton showroom", "Made to measure in Clayton", "Installed by our own team"]
      : ["Tell us about your windows", "Free measure & quote — at your place or our Clayton showroom", "Made to measure in Clayton", "Installed by our own team"];
  const tradeSteps = ["Send us your plans", "We advise on pelmets, recesses and Molex pre-wiring", "Made to measure in Clayton", "Installed and programmed by our team, with our licensed electrician"];
  const steps = isTrade ? tradeSteps : processSteps;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        headline: project.h1 ?? project.title,
        url,
        abstract: summary,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        text: fullText,
        about: project.products.map((product) => product.name),
        ...(contributors.length ? { contributor: contributors } : {}),
        ...(project.datePublished ? { datePublished: project.datePublished } : {}),
        ...(project.completed && { dateCreated: project.completedDate ?? project.completed }),
        ...(images.length && { image: images.map((m) => absoluteUrl(m.src)) }),
        locationCreated: {
          "@type": "Place",
          name: locationLine,
          address: {
            "@type": "PostalAddress",
            ...(project.address && { streetAddress: project.address }),
            addressLocality: project.suburb,
            addressRegion: "VIC",
            ...(project.postcode && { postalCode: project.postcode }),
            addressCountry: "AU",
          },
        },
        creator: { "@type": "LocalBusiness", name: "Tiptop Blinds", url: SITE },
        mentions: caseStudyProductMentions(project.products),
        // Keep all clips on the project; the sitewide normaliser retains one top-level entity per type.
        ...(videos.length && { video: videos.map((v) => ({
          "@type": "VideoObject",
          name: v.alt,
          description: v.alt,
          contentUrl: absoluteUrl(v.src),
          ...(v.poster && { thumbnailUrl: absoluteUrl(v.poster) }),
          uploadDate: project.completedDate ?? project.completed ?? "2024-12-11",
        })) }),
        ...(project.testimonial && { review: { "@type": "Review", reviewBody: project.testimonial.quote, author: { "@type": "Person", name: project.testimonial.name } } }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/projects` },
          { "@type": "ListItem", position: 3, name: project.type, item: `${SITE}/projects` },
          { "@type": "ListItem", position: 4, name: project.title, item: url },
        ],
      },
      caseStudyService(project),
      ...(project.faqs?.length ? [{
        "@type": "FAQPage",
        "@id": `${url}#faqs`,
        mainEntity: project.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }] : []),
    ],
  };

  return (
    <Layout>
      <article>
        <header className="pb-10 pt-32 md:pt-40">
          <div className="container mx-auto max-w-5xl px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="label-uppercase mb-6 flex flex-wrap items-center gap-2">
              <Link to="/">Home</Link><span aria-hidden="true">›</span>
              <Link to="/projects">Projects</Link><span aria-hidden="true">›</span>
              <Link to="/projects">{project.type}</Link><span aria-hidden="true">›</span>
              <span aria-current="page">{project.title}</span>
            </nav>
            <h1 className="heading-display mb-5 text-foreground">{project.h1 ?? project.title}</h1>
            <p className="mb-10 flex items-start gap-2 text-body text-muted-foreground"><MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />{locationLine}</p>
            <dl className="grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="min-w-0">
                  <dt className="label-uppercase mb-2">{fact.label}</dt>
                  <dd className="text-body text-foreground">{fact.values.map((value) => <span key={value} className="block">{value}</span>)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        {images[0] && (
          <div className="container mx-auto mb-10 max-w-6xl px-6 lg:px-8">
            <img src={images[0].src} alt={images[0].alt} loading="eager" fetchPriority="high" decoding="async" className="aspect-[4/5] w-full rounded-sm object-cover object-[50%_30%] md:aspect-[16/9]" />
          </div>
        )}

        <div className="container mx-auto max-w-5xl px-6 lg:px-8">
          <aside aria-label="Project summary" className="mb-6 rounded-sm bg-secondary/40 p-6 md:p-8">
            <span className="label-uppercase mb-3 block">At a glance</span>
            <p className="text-lg text-foreground">{summary}</p>
          </aside>

          {project.beforeAfter && (
            <Section label="The transformation" title="Before & after">
              <div className="grid gap-6 md:grid-cols-2">
                {([ ["Before", project.beforeAfter.before], ["After", project.beforeAfter.after] ] as const).map(([label, image]) => (
                  <figure key={label}>
                    <span className="label-uppercase mb-3 block">{label}</span>
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-sm object-cover" />
                  </figure>
                ))}
              </div>
            </Section>
          )}

          {project.challenge && <Section label="The brief" title="What they needed">{project.challenge.map((text) => <p key={text} className="text-body">{text}</p>)}</Section>}
          {project.solution && <Section label="Our solution" title="What we did">{project.solution.map((text) => <p key={text} className="text-body">{text}</p>)}</Section>}
          {project.story && <Section label="The project" title="What they needed and what we did">{project.story.map((text) => <p key={text} className="text-body">{text}</p>)}</Section>}
          {project.sections?.map((section) => <Section key={section.title} label="Our solution" title={section.title}>{section.paragraphs.map((text) => <p key={text} className="text-body">{text}</p>)}</Section>)}
          {project.result && <Section label="The result" title="How it turned out"><p className="text-body">{project.result}</p></Section>}
          {project.price && <Section label="Pricing" title="Project investment"><p className="text-2xl font-light text-foreground">{project.price}</p>{project.priceNote && <p className="text-body">{project.priceNote}</p>}<p className="text-sm text-muted-foreground">Every project is different. Book a free measure and quote for exact pricing.</p></Section>}

          <Section label="Installed" title="Products we used">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.products.map((product) => (
                <li key={product.name} className="flex items-start gap-3 rounded-sm border border-border p-4">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    {product.href ? <Link to={product.href} className="text-foreground underline underline-offset-4">{product.name}</Link> : <span className="text-foreground">{product.name}</span>}
                    {product.detail && <p className="mt-1 text-sm text-muted-foreground">{product.detail}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          {(images.length > 1 || videos.length > 0) && (
            <section className="border-t border-border py-10" aria-labelledby="project-gallery-title">
              <span className="label-uppercase mb-2 block">Gallery</span>
              <h2 id="project-gallery-title" className="mb-6 text-2xl font-light text-foreground">Photos and video</h2>
              {videos.length > 0 && (
                <div className="mb-6 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
                  {videos.map((video) => (
                    <div key={video.src} className="aspect-[9/16] w-full overflow-hidden rounded-sm bg-secondary">
                      <video src={video.src} poster={video.poster} autoPlay muted loop playsInline preload="metadata" className="block h-full w-full object-contain" aria-label={video.alt} />
                    </div>
                  ))}
                </div>
              )}
              {images.length > 1 && (
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                  {images.slice(1).map((image) => <img key={image.src} src={image.src} alt={image.alt} loading="lazy" decoding="async" className="aspect-[9/16] w-full rounded-sm object-cover" />)}
                </div>
              )}
            </section>
          )}

          {project.testimonial && <Section label="Client feedback" title="In their words"><blockquote className="text-xl font-light text-foreground">“{project.testimonial.quote}”</blockquote><p className="text-sm text-muted-foreground">— {project.testimonial.name}</p></Section>}

          {project.suitsYouIf?.length ? (
            <Section label="Who it suits" title={audience === "homeowner" ? "Is this right for your home?" : "Is this right for your space?"}>
              <ul className="space-y-3">
                {project.suitsYouIf.map((item) => <li key={item} className="flex items-start gap-3 text-body"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /><span>{item}</span></li>)}
              </ul>
            </Section>
          ) : null}

          {project.costFactors?.length ? (
            <Section label="Honest pricing" title="What affects the cost of a project like this?">
              <ul className="list-disc space-y-2 pl-5 text-body">{project.costFactors.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="text-body">Every project is measured and quoted individually — there's no obligation and the measure is free.</p>
              <p><Link to="/blog/roller-blinds-cost-melbourne" className="text-foreground underline underline-offset-4">Read our roller blind price guide →</Link></p>
            </Section>
          ) : null}

          {project.faqs?.length ? (
            <Section label="Common questions" title="Frequently asked questions">
              <div className="space-y-7">
                {project.faqs.map((faq) => <div key={faq.q}><h3 className="mb-2 text-lg font-medium text-foreground">{faq.q}</h3><p className="text-body">{faq.a}</p></div>)}
              </div>
            </Section>
          ) : null}

          {articles.length > 0 && (
            <Section label="Do your homework" title="Before you book: guides worth reading">
              <p className="text-body">Most of our clients read a few of these first — they'll make your free measure quicker and your decisions easier.</p>
              <div className="grid gap-4 sm:grid-cols-3">
                {articles.map((article) => (
                  <Link key={article.slug} to={`/blog/${article.slug}`} className="group flex min-h-40 flex-col rounded-sm border border-border p-5">
                    <h3 className="mb-4 text-lg font-light text-foreground">{article.title}</h3>
                    <span className="mt-auto text-sm text-muted-foreground">{article.readTime} min read <span className="ml-2" aria-hidden="true">→</span></span>
                  </Link>
                ))}
              </div>
            </Section>
          )}

          {hasMotorisedRollerBlindsTag(project.productTags) && (
            <MotorisedRollerBlindsOffer variant="callout" />
          )}

          <section className="border-t border-border py-10" aria-labelledby="project-cta-title">
            <h2 id="project-cta-title" className="heading-section mb-4 text-foreground">{project.ctaTitle ?? `Planning something similar in ${project.suburb}?`}</h2>
            <p className="mb-8 text-body">{project.ctaText ?? "Book a free measure and quote, or visit our Clayton showroom to see these products working."}</p>
            <div className="mb-8">
              <h3 className="label-uppercase mb-4">What happens next</h3>
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => <li key={step} className="border-t border-border pt-3 text-sm text-muted-foreground"><span className="mb-2 block font-medium text-foreground">{index + 1}</span>{step}</li>)}
              </ol>
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {isTrade ? (
                <Button asChild size="lg" className="h-auto min-h-12 w-full whitespace-normal sm:w-auto"><Link to="/contact">Talk to us about your project</Link></Button>
              ) : !includesRollerBlinds ? (
                <Button asChild size="lg" className="h-auto min-h-12 w-full whitespace-normal sm:w-auto"><Link to="/contact">Book a Free Measure & Quote</Link></Button>
              ) : (
                <RollerQuoteCTA label="Book a Free Measure & Quote" className="mt-0 w-full border-0 pt-0 sm:w-auto" buttonClassName="w-full sm:w-auto" />
              )}
              <Button asChild variant="outline" size="lg" className="h-auto min-h-12 w-full whitespace-normal sm:w-auto"><a href={CALLBACK_URL} target="_blank" rel="noopener noreferrer">Request a Callback</a></Button>
            </div>
            <p className="mt-4 text-sm"><Link to="/showroom" className="text-foreground underline underline-offset-4">Visit our Clayton showroom</Link></p>
            <p className="mt-5 text-sm text-muted-foreground"><Link to="/testimonials" className="text-foreground underline underline-offset-4">Read what Melbourne homeowners say about us →</Link></p>
          </section>

          {related.length > 0 && (
            <section className="border-t border-border py-10" aria-labelledby="more-like-this-title">
              <span className="label-uppercase mb-2 block">Keep exploring</span>
              <h2 id="more-like-this-title" className="mb-6 text-2xl font-light text-foreground">More projects like this</h2>
              <ProjectCards projects={related} />
              {project.relatedProjectLinks?.map((relatedProject) => (
                <p key={relatedProject.href} className="mt-6"><Link to={relatedProject.href} className="text-foreground underline underline-offset-4">Explore {relatedProject.title} →</Link></p>
              ))}
              {project.suburbHub && <p className="mt-6"><Link to={project.suburbHub} className="text-foreground underline underline-offset-4">{getRollerSuburbPage(project.suburbHub.split("/").pop() ?? "") ? "Roller blinds" : "Window furnishings"} in {project.suburb} →</Link></p>}
            </section>
          )}
        </div>

        <nav aria-label="More projects" className="container mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-border px-6 pb-16 pt-8 lg:px-8">
          <Button asChild variant="outline"><Link to="/projects"><ArrowLeft className="mr-2 h-4 w-4" />All Projects</Link></Button>
          {next && next.id !== project.id && <Button asChild variant="outline" className="h-auto max-w-full whitespace-normal py-2"><Link to={`/projects/case-studies/${next.id}`}>Next: {next.title}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>}
        </nav>
      </article>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </Layout>
  );
}
