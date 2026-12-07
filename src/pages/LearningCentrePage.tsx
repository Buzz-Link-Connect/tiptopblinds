import { Link } from "@/lib/router-compat";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Star } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { learningTopics, clientProjects } from "@/data/learningCentre";
import { responsivePublicImage } from "@/lib/publicImage";

const hero = responsivePublicImage("/images/motorised-mounteliza.jpg", "100vw");

const jumpLinks = [
  ...learningTopics.map((t) => ({ id: t.id, label: t.label })),
  { id: "reviews", label: "Reviews" },
  { id: "projects", label: "Projects" },
];

const LearningCentrePage = () => (
  <Layout>
    {/* Hero */}
    <section className="relative pt-40 pb-20 md:pt-56 md:pb-28 overflow-hidden">
      <img {...hero} alt="Motorised roller blinds in a Mount Eliza living room" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-linear-to-r from-foreground/85 via-foreground/65 to-foreground/30" />
      <div className="relative container mx-auto px-6 lg:px-8">
        <span className="label-uppercase block mb-4 text-background/80">Learning Centre</span>
        <h1 className="heading-display text-background mb-6 max-w-3xl">
          Ask us anything. <em className="font-serif not-italic">We'll answer.</em>
        </h1>
        <p className="text-lg text-background/85 max-w-2xl mb-10">
          Straight answers to the questions people ask before buying blinds, curtains and awnings — including price. No sales talk. Just what you need to decide.
        </p>
        <nav aria-label="Learning Centre topics" className="flex flex-wrap gap-2">
          {jumpLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="rounded-full border border-background/40 px-4 py-2 text-sm text-background hover:bg-background hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </section>

    {/* Big 5 topics */}
    {learningTopics.map((topic, i) => (
      <section key={topic.id} id={topic.id} className={`section-padding scroll-mt-24 ${i % 2 ? "bg-secondary/40" : ""}`}>
        <div className="container mx-auto px-6 lg:px-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="lg:sticky lg:top-28 self-start">
            <span className="label-uppercase block mb-3 text-primary">{String(i + 1).padStart(2, "0")} · {topic.label}</span>
            <h2 className="heading-section text-foreground mb-4">{topic.question}</h2>
            <p className="text-body text-muted-foreground">{topic.intro}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {topic.articles.map((a) => (
              <li key={a.slug}>
                <Link to={`/blog/${a.slug}`} className="group flex h-full flex-col justify-between gap-6 rounded-sm border border-border bg-background p-6 transition-all hover:-translate-y-0.5 hover:border-foreground/40 hover:shadow-md">
                  <h3 className="text-lg font-medium leading-snug text-foreground">{a.title}</h3>
                  <span className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{a.readTime} min read</span>
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ))}

    {/* Reviews */}
    <section id="reviews" className="section-padding scroll-mt-24 bg-foreground text-background">
      <div className="container mx-auto px-6 lg:px-8 text-center max-w-3xl">
        <span className="label-uppercase block mb-3 text-background/70">0{learningTopics.length + 1} · Reviews</span>
        <h2 className="heading-section text-background mb-4">What do other customers say?</h2>
        <div className="flex justify-center gap-1 mb-4" aria-label="4.3 out of 5 stars">
          {[0, 1, 2, 3, 4].map((n) => <Star key={n} className={`h-6 w-6 ${n < 4 ? "fill-current" : ""}`} />)}
        </div>
        <p className="text-lg text-background/80 mb-8">Rated 4.3 on Google by Melbourne homeowners and businesses</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" variant="secondary"><Link to="/testimonials">Read customer reviews</Link></Button>
          <Button asChild size="lg" variant="outline" className="border-background text-background bg-transparent hover:bg-background/10"><Link to="/projects">See finished projects</Link></Button>
        </div>
      </div>
    </section>

    {/* Client projects */}
    <section id="projects" className="section-padding scroll-mt-24">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="label-uppercase block mb-3 text-primary">Recent projects</span>
          <h2 className="heading-section text-foreground mb-4">Roller blinds in the real world</h2>
          <p className="text-body text-muted-foreground">How we solved light, height and access problems for a bar, a home and an office.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {clientProjects.map((p, i) => (
            <article key={p.id} id={p.id} className="flex flex-col rounded-sm bg-secondary p-8">
              <div className="flex items-center justify-between mb-6">
                <span className="text-5xl font-light text-foreground/20">{String(i + 1).padStart(2, "0")}</span>
                <span className="rounded-full bg-background px-3 py-1 text-xs uppercase tracking-wider text-foreground">{p.type}</span>
              </div>
              <h3 className="text-2xl font-medium text-foreground mb-2">{p.name}</h3>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground mb-5"><MapPin className="h-4 w-4 shrink-0" />{p.location}</p>
              <ul className="flex flex-wrap gap-2 mb-6">
                {p.products.map((t) => <li key={t} className="rounded-full border border-foreground/20 px-3 py-1 text-xs text-foreground">{t}</li>)}
              </ul>
              <p className="text-body text-muted-foreground">{p.story}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding bg-primary text-center">
      <div className="container mx-auto px-6 lg:px-8 max-w-2xl">
        <h2 className="heading-section text-primary-foreground mb-4">Still have a question?</h2>
        <p className="text-lg text-primary-foreground/80 mb-8">Ask us. If people ask it, we'll answer it — and it may become the next guide here.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="brass" size="xl"><Link to="/contact">Ask a question <ArrowRight className="w-5 h-5 ml-2" /></Link></Button>
          <Button asChild variant="outline" size="xl" className="border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground/10"><Link to="/showroom">Visit the showroom</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default LearningCentrePage;
