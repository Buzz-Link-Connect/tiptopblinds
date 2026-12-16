import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ProjectImageCard from "@/components/projects/ProjectImageCard";
import MediaLightbox, { type LightboxItem } from "@/components/projects/MediaLightbox";
import MotorisedRollerBlindsOffer from "@/components/MotorisedRollerBlindsOffer";
import {
  caseStudies,
  caseStudyProductCategories,
  caseStudySummary,
  PRODUCT_CATEGORY_LABELS,
  relatedCaseStudies,
  type CaseStudy,
} from "@/data/projectCaseStudies";
import { mediaSize } from "@/data/caseStudyMediaSizes";
import { learningTopics } from "@/data/learningCentre";
import { getRollerSuburbPage } from "@/data/rollerProjects";
import { hasMotorisedRollerBlindsTag } from "@/data/motorisedRollerBlindsOffer";
import { caseStudySchema } from "@/lib/caseStudySchema";
import { ROLLER_QUOTE_URL } from "@/lib/rollerQuoteLinks";

const CALLBACK_URL = "https://go.tiptopblinds.co/request-a-call-back";
const HOME_STEPS = ["Tell us about your windows", "Free measure & quote — at your place or our Clayton showroom", "Made to measure in Clayton", "Installed by our own team"];
const TRADE_STEPS = ["Send us your plans", "We advise on pelmets, recesses and Molex pre-wiring", "Made to measure in Clayton", "Installed and programmed by our team, with our licensed electrician"];

const eyebrow = "text-[11px] font-medium uppercase tracking-[0.2em]";
const quietLink = "text-foreground underline underline-offset-4";
const blockHeading = "text-2xl font-light leading-snug tracking-tight text-foreground md:text-3xl";

/** Width and height keep the photo's space reserved before it loads. */
const sizeOf = (src: string) => {
  const [width, height] = mediaSize(src) ?? [4, 5];
  return { width, height };
};

interface StoryBlock { title: string; paragraphs: string[] }

/**
 * Editorial case-study design: full-bleed hero, facts strip, magazine-style story,
 * masonry gallery with a viewer. Reads the same data as the current design.
 */
export default function EditorialProjectPage({ project }: { project: CaseStudy }) {
  const [viewing, setViewing] = useState<number | null>(null);

  const position = caseStudies.findIndex((item) => item.id === project.id);
  const next = caseStudies[(position + 1) % caseStudies.length];
  const related = relatedCaseStudies(project);
  const summary = caseStudySummary(project);
  const categories = caseStudyProductCategories(project);
  const audience = project.audience ?? "homeowner";
  const isTrade = audience === "trade";
  const includesRollerBlinds = categories.includes("roller-blinds");

  const media: LightboxItem[] = project.media ?? [];
  const hero = media.find((item) => item.kind !== "video");
  const rest = media.filter((item) => item !== hero);

  const story: StoryBlock[] = [
    ...(project.challenge ? [{ title: "What they needed", paragraphs: project.challenge }] : []),
    ...(project.solution ? [{ title: "What we did", paragraphs: project.solution }] : []),
    ...(project.story ? [{ title: "What they needed and what we did", paragraphs: project.story }] : []),
    ...(project.sections ?? []),
    ...(project.result ? [{ title: "How it turned out", paragraphs: [project.result] }] : []),
  ];

  // A photo follows every second story section; whatever is left fills the gallery.
  const restPhotos = rest.filter((item) => item.kind !== "video");
  const storySlots = Math.max(0, Math.floor((story.length - 1) / 2));
  const storyPhotos = restPhotos.slice(0, storySlots);
  const gallery = rest.filter((item) => !storyPhotos.includes(item));
  const open = (item: LightboxItem) => setViewing(media.indexOf(item));

  const productLine = categories.map((category) => PRODUCT_CATEGORY_LABELS[category]).join(" & ");
  const heroLine = project.highlight ?? summary.split(/(?<=\.)\s/)[0] ?? summary;
  const facts = [
    { label: "Suburb", values: [`${project.suburb}, VIC`] },
    ...(project.address ? [{ label: "Location", values: [project.address] }] : []),
    { label: "Product", values: project.products.slice(0, 3).map((product) => product.name) },
    ...(project.fabrics?.length ? [{ label: "Fabric", values: project.fabrics.slice(0, 3).map((item) => project.fabrics?.length === 1 ? item.fabric : `${item.use}: ${item.fabric}`) }] : []),
    ...(project.operation ? [{ label: "Operation", values: [project.operation] }] : []),
    ...(project.completed ? [{ label: "Completed", values: [project.completed] }] : []),
    ...(project.client ? [{ label: "Client", values: [project.client] }] : []),
    ...(project.architect ? [{ label: "Architect", values: [project.architect] }] : []),
    ...(project.builder ? [{ label: "Builder", values: [project.builder] }] : []),
  ].slice(0, 6);

  const articles = (project.relatedArticles ?? [])
    .map((slug) => learningTopics.flatMap((topic) => topic.articles).find((article) => article.slug === slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
    .slice(0, 3);
  const steps = isTrade ? TRADE_STEPS : HOME_STEPS;
  const quoteHref = isTrade || !includesRollerBlinds ? "/contact" : ROLLER_QUOTE_URL;

  return (
    <Layout>
      <article>
        {/* Hero: the photo runs edge to edge beneath the site header */}
        <header className="relative isolate flex h-[75vh] min-h-[520px] items-end overflow-hidden bg-primary md:h-[90vh]">
          {hero && (
            <img
              src={hero.src}
              alt={hero.alt}
              {...sizeOf(hero.src)}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 -z-20 size-full object-cover object-[50%_45%]"
            />
          )}
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-foreground/85 via-foreground/30 to-transparent" aria-hidden="true" />
          <div className="container mx-auto px-6 pb-10 text-background md:pb-16 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] tracking-wide text-background/75">
              <Link to="/" className="hover:text-background">Home</Link><span aria-hidden="true">/</span>
              <Link to="/projects" className="hover:text-background">Projects</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{project.title}</span>
            </nav>
            <p className={`${eyebrow} mb-3 text-background/85`}>{productLine ? `${productLine} · ${project.suburb}` : project.suburb}</p>
            <h1 className="max-w-4xl text-3xl font-light leading-tight tracking-tight text-background md:text-5xl lg:text-6xl">{project.h1 ?? project.title}</h1>
            <p className="mt-4 max-w-2xl text-base text-background/85 md:text-lg">{heroLine}</p>
          </div>
        </header>

        {/* At a glance */}
        <section aria-labelledby="at-a-glance-title" className="border-b border-border">
          <div className="container mx-auto px-6 lg:px-8">
            <h2 id="at-a-glance-title" className="sr-only">At a glance</h2>
            <dl className="grid grid-cols-2 gap-x-6 lg:flex lg:gap-0 lg:divide-x lg:divide-border">
              {facts.map((fact, index) => (
                <div key={fact.label} className={`min-w-0 py-5 lg:flex-1 lg:px-6 lg:py-8 lg:first:pl-0 lg:last:pr-0 ${index > 1 ? "border-t border-border lg:border-t-0" : ""} ${facts.length % 2 === 1 && index === facts.length - 1 ? "col-span-2" : ""}`}>
                  <dt className={`${eyebrow} mb-2 text-muted-foreground`}>{fact.label}</dt>
                  <dd className="text-sm font-normal leading-relaxed text-foreground md:text-base">{fact.values.map((value) => <span key={value} className="block">{value}</span>)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Story */}
        <div className="py-16 md:py-24">
          <div className="mx-auto max-w-[680px] px-6">
            <p className="text-xl font-light leading-relaxed text-foreground md:text-2xl md:leading-relaxed">{summary}</p>
          </div>

          {project.beforeAfter && (
            <section aria-labelledby="before-after-title" className="container mx-auto mt-14 max-w-5xl px-6 md:mt-20 lg:px-8">
              <h2 id="before-after-title" className={`${blockHeading} mb-6`}>Before &amp; after</h2>
              <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
                {([["Before", project.beforeAfter.before], ["After", project.beforeAfter.after]] as const).map(([label, image]) => (
                  <figure key={label}>
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-sm object-cover" />
                    <figcaption className={`${eyebrow} mt-3 text-muted-foreground`}>{label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {story.map((block, index) => {
            const photo = index % 2 === 1 ? storyPhotos[(index - 1) / 2] : undefined;
            const size = photo ? sizeOf(photo.src) : null;
            const portrait = size ? size.height > size.width : false;
            const shiftLeft = ((index - 1) / 2) % 2 === 0;
            return (
              <div key={block.title}>
                <section className="mx-auto mt-14 max-w-[680px] px-6 md:mt-20">
                  <h2 className={`${blockHeading} mb-5`}>{block.title}</h2>
                  <div className="space-y-5">
                    {block.paragraphs.map((text) => <p key={text} className="text-body leading-8 md:text-[17px]">{text}</p>)}
                  </div>
                </section>
                {photo && size && (
                  <figure className={`mx-auto mt-14 px-6 md:mt-20 ${portrait
                    ? `max-w-[480px] ${shiftLeft ? "lg:-translate-x-28" : "lg:translate-x-28"}`
                    : shiftLeft ? "max-w-6xl" : "max-w-4xl lg:translate-x-16"}`}
                  >
                    <button type="button" onClick={() => open(photo)} className="group block w-full overflow-hidden rounded-sm bg-secondary" aria-label={`View photo: ${photo.alt}`}>
                      <img src={photo.src} alt={photo.alt} {...size} loading="lazy" decoding="async" className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
                    </button>
                    <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">{photo.alt}</figcaption>
                  </figure>
                )}
              </div>
            );
          })}

          {project.price && (
            <section className="mx-auto mt-14 max-w-[680px] px-6 md:mt-20">
              <h2 className={`${blockHeading} mb-5`}>Project investment</h2>
              <p className="text-2xl font-light text-foreground">{project.price}</p>
              {project.priceNote && <p className="mt-4 text-body leading-8">{project.priceNote}</p>}
              <p className="mt-4 text-sm text-muted-foreground">Every project is different. Book a free measure and quote for exact pricing.</p>
            </section>
          )}

          {project.testimonial && (
            <figure className="mx-auto mt-14 max-w-[680px] border-l border-foreground px-6 md:mt-20 md:pl-10">
              <blockquote className="text-xl font-light leading-relaxed text-foreground md:text-2xl md:leading-relaxed">“{project.testimonial.quote}”</blockquote>
              <figcaption className={`${eyebrow} mt-5 text-muted-foreground`}>{project.testimonial.name}</figcaption>
            </figure>
          )}
        </div>

        {/* Gallery */}
        {gallery.length > 0 && (
          <section aria-labelledby="project-gallery-title" className="bg-secondary/30 py-16 md:py-24">
            <div className="container mx-auto max-w-6xl px-6 lg:px-8">
              <h2 id="project-gallery-title" className={`${blockHeading} mb-8`}>Photos and video</h2>
              <ul className={`gap-4 [column-fill:balance] ${gallery.length === 1 ? "mx-auto max-w-xl" : gallery.length === 2 ? "columns-2" : "columns-2 lg:columns-3"}`}>
                {gallery.map((item) => {
                  const still = item.kind === "video" ? item.poster : item.src;
                  const size = still ? sizeOf(still) : { width: 9, height: 16 };
                  return (
                    <li key={item.src} className="mb-4 break-inside-avoid">
                      <button
                        type="button"
                        onClick={() => open(item)}
                        aria-label={`${item.kind === "video" ? "Play video" : "View photo"}: ${item.alt}`}
                        className="group relative block w-full overflow-hidden rounded-sm bg-secondary"
                        style={still ? undefined : { aspectRatio: "9 / 16" }}
                      >
                        {still && <img src={still} alt={item.alt} {...size} loading="lazy" decoding="async" className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" />}
                        {item.kind === "video" && (
                          <span className="absolute inset-0 flex items-center justify-center bg-foreground/15" aria-hidden="true">
                            <span className="flex size-14 items-center justify-center rounded-full border border-background/70 bg-foreground/40 text-background">
                              <Play className="ml-0.5 size-5" />
                            </span>
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        {/* Products used */}
        <section aria-labelledby="products-used-title" className="py-16 md:py-24">
          <div className="container mx-auto max-w-5xl px-6 lg:px-8">
            <p className={`${eyebrow} mb-3 text-muted-foreground`}>Installed</p>
            <h2 id="products-used-title" className={`${blockHeading} mb-8`}>Products we used</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.products.map((product) => {
                const body = (
                  <>
                    <h3 className="text-lg font-normal leading-snug text-foreground">{product.name}</h3>
                    {product.detail && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.detail}</p>}
                    {product.href && (
                      <span className="mt-auto inline-flex items-center pt-6 text-sm text-foreground">
                        View product <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    )}
                  </>
                );
                const card = "group flex h-full flex-col rounded-sm border border-border p-6 transition-colors";
                return (
                  <li key={product.name}>
                    {product.href ? <Link to={product.href} className={`${card} hover:border-foreground`}>{body}</Link> : <div className={card}>{body}</div>}
                  </li>
                );
              })}
            </ul>

            {(project.suitsYouIf?.length || project.costFactors?.length) ? (
              <div className="mt-16 grid gap-12 border-t border-border pt-12 md:mt-20 md:grid-cols-2 md:gap-16 md:pt-16">
                {project.suitsYouIf?.length ? (
                  <section>
                    <h2 className="mb-5 text-xl font-light tracking-tight text-foreground md:text-2xl">{audience === "homeowner" ? "Is this right for your home?" : "Is this right for your space?"}</h2>
                    <ul className="divide-y divide-border border-y border-border">
                      {project.suitsYouIf.map((item) => <li key={item} className="py-3 text-body">{item}</li>)}
                    </ul>
                  </section>
                ) : null}
                {project.costFactors?.length ? (
                  <section>
                    <h2 className="mb-5 text-xl font-light tracking-tight text-foreground md:text-2xl">What affects the cost of a project like this?</h2>
                    <ul className="divide-y divide-border border-y border-border">
                      {project.costFactors.map((item) => <li key={item} className="py-3 text-body">{item}</li>)}
                    </ul>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Every project is measured and quoted individually — there's no obligation and the measure is free.</p>
                    <p className="mt-3 text-sm"><Link to="/blog/roller-blinds-cost-melbourne" className={quietLink}>Read our roller blind price guide →</Link></p>
                  </section>
                ) : null}
              </div>
            ) : null}

            {hasMotorisedRollerBlindsTag(project.productTags) && (
              <div className="mt-16 md:mt-20"><MotorisedRollerBlindsOffer variant="note" /></div>
            )}
          </div>
        </section>

        {/* Questions and guides */}
        {(project.faqs?.length || articles.length > 0) ? (
          <section className="bg-secondary/30 py-16 md:py-24">
            <div className="container mx-auto max-w-3xl px-6 lg:px-8">
              {project.faqs?.length ? (
                <>
                  <p className={`${eyebrow} mb-3 text-muted-foreground`}>Common questions</p>
                  <h2 className={`${blockHeading} mb-6`}>Frequently asked questions</h2>
                  <Accordion type="single" collapsible className="border-t border-border">
                    {project.faqs.map((faq, index) => (
                      <AccordionItem key={faq.q} value={`faq-${index}`} className="border-border">
                        <AccordionTrigger className="py-5 text-left text-base font-normal text-foreground hover:no-underline md:text-lg">
                          <span className="pr-4">{faq.q}</span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-6 text-body leading-8">{faq.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </>
              ) : null}
              {articles.length > 0 && (
                <div className={project.faqs?.length ? "mt-16" : ""}>
                  <h2 className="mb-3 text-xl font-light tracking-tight text-foreground md:text-2xl">Before you book: guides worth reading</h2>
                  <p className="mb-5 text-body">Most of our clients read a few of these first — they'll make your free measure quicker and your decisions easier.</p>
                  <ul className="divide-y divide-border border-y border-border">
                    {articles.map((article) => (
                      <li key={article.slug}>
                        <Link to={`/blog/${article.slug}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-4">
                          <h3 className="text-base font-normal text-foreground underline-offset-4 group-hover:underline">{article.title}</h3>
                          <span className="text-xs text-muted-foreground">{article.readTime} min read</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ) : null}

        {/* Related projects */}
        {related.length > 0 && (
          <section aria-labelledby="more-like-this-title" className="py-16 md:py-24">
            <div className="container mx-auto px-6 lg:px-8">
              <p className={`${eyebrow} mb-3 text-muted-foreground`}>Keep exploring</p>
              <h2 id="more-like-this-title" className={`${blockHeading} mb-8`}>More projects like this</h2>
              <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                {related.map((item) => {
                  const image = item.media?.find((entry) => entry.kind !== "video");
                  return (
                    <ProjectImageCard
                      key={item.id}
                      project={{
                        href: `/projects/case-studies/${item.id}`,
                        title: item.title,
                        location: item.suburb,
                        image: image?.src ?? "",
                        alt: image?.alt ?? "",
                        chips: caseStudyProductCategories(item).map((category) => PRODUCT_CATEGORY_LABELS[category]),
                      }}
                    />
                  );
                })}
              </div>
              <ul className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-8">
                {project.relatedProjectLinks?.map((item) => (
                  <li key={item.href}><Link to={item.href} className={quietLink}>Explore {item.title} →</Link></li>
                ))}
                {project.suburbHub && (
                  <li><Link to={project.suburbHub} className={quietLink}>{getRollerSuburbPage(project.suburbHub.split("/").pop() ?? "") ? "Roller blinds" : "Window furnishings"} in {project.suburb} →</Link></li>
                )}
              </ul>
            </div>
          </section>
        )}

        {/* Call to action */}
        <section aria-labelledby="project-cta-title" className="bg-foreground py-16 text-background md:py-24">
          <div className="container mx-auto max-w-5xl px-6 lg:px-8">
            <h2 id="project-cta-title" className="max-w-3xl text-3xl font-light leading-tight tracking-tight text-background md:text-4xl">{project.ctaTitle ?? `Planning something similar in ${project.suburb}?`}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-background/75">{project.ctaText ?? "Book a free measure and quote, or visit our Clayton showroom to see these products working."}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-sm bg-background px-8 text-foreground hover:bg-background/90">
                <Link to={quoteHref}>{isTrade ? "Talk to us about your project" : "Book Free Measure & Quote"}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal rounded-sm border-background/50 bg-transparent px-8 text-background hover:bg-background/10 hover:text-background">
                <a href={CALLBACK_URL} target="_blank" rel="noopener noreferrer">Request a Call Back</a>
              </Button>
            </div>
            <h3 className={`${eyebrow} mb-5 mt-14 text-background/60`}>What happens next</h3>
            <ol className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step} className="border-t border-background/25 pt-4 text-sm leading-relaxed text-background/75">
                  <span className="mb-2 block text-background">{String(index + 1).padStart(2, "0")}</span>{step}
                </li>
              ))}
            </ol>
            <p className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:gap-8">
              <Link to="/showroom" className="text-background underline underline-offset-4">Visit our Clayton showroom</Link>
              <Link to="/testimonials" className="text-background underline underline-offset-4">Read what Melbourne homeowners say about us →</Link>
            </p>
          </div>
        </section>

        <nav aria-label="More projects" className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-8 lg:px-8">
          <Link to="/projects" className="inline-flex items-center text-sm text-foreground underline-offset-4 hover:underline"><ArrowLeft className="mr-2 size-4" aria-hidden="true" />All Projects</Link>
          {next && next.id !== project.id && (
            <Link to={`/projects/case-studies/${next.id}`} className="inline-flex max-w-full items-center text-sm text-foreground underline-offset-4 hover:underline">Next: {next.title}<ArrowRight className="ml-2 size-4 shrink-0" aria-hidden="true" /></Link>
          )}
        </nav>
      </article>
      <MediaLightbox items={media} index={viewing} onChange={setViewing} />
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema(project)) }} />
    </Layout>
  );
}
