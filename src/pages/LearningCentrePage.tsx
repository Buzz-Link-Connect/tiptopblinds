import { Link } from "@/lib/router-compat";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, MapPin, Search, Star, X } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { learningTopics, clientProjects } from "@/data/learningCentre";
import { responsivePublicImage } from "@/lib/publicImage";
import { searchLearningCentre } from "@/lib/learningSearch";
import RollerQuoteCTA from "@/components/roller/RollerQuoteCTA";

const hero = responsivePublicImage("/images/motorised-mounteliza.jpg", "100vw");
const topics = [
  ...learningTopics.map((topic) => ({ id: topic.id, label: topic.label })),
  { id: "reviews", label: "Reviews" },
  { id: "projects", label: "Projects" },
];
const panelClass = "mt-0 data-[state=inactive]:hidden motion-safe:data-[state=active]:animate-fade-in";

const LearningCentrePage = () => {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("cost");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const searching = query.trim().length > 0;
  const results = searchLearningCentre(query);
  return (
  <Layout>
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-56 md:pb-20">
      <img {...hero} alt="Motorised roller blinds in a Mount Eliza living room" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-foreground/65" />
      <div className="relative container mx-auto px-6 lg:px-8">
        <span className="label-uppercase mb-5 block text-background/80">Learning Centre</span>
        <h1 className="heading-display mb-6 max-w-3xl text-background">
          Ask us anything.<br />We'll answer.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-background/85">
          Straight answers to the questions people ask before buying blinds, curtains and awnings — including price. No sales talk. Just what you need to decide.
        </p>
      </div>
    </section>

    <section className="bg-background py-10 md:py-14">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <label htmlFor="learning-search" className="mb-3 block text-sm font-medium text-foreground">Search the Learning Centre</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="learning-search" type="search" placeholder="Search products, guides or keywords…" value={query} onChange={(event) => setQuery(event.target.value)} className="h-14 rounded-sm pl-12 pr-14 text-base [&::-webkit-search-cancel-button]:appearance-none" />
            {query && <Button type="button" variant="ghost" size="icon" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2"><X className="h-4 w-4" /></Button>}
          </div>
        </div>
        <Tabs value={topic} onValueChange={(value) => { setTopic(value); setQuery(""); setSelectedProject(null); }}>
          <TabsList aria-label="Learning Centre topics" className="mb-10 grid h-auto w-full grid-cols-2 justify-start gap-2 rounded-none border-b border-border bg-transparent p-0 pb-8 sm:grid-cols-3 lg:flex lg:flex-wrap">
            {topics.map((topic) => (
              <TabsTrigger key={topic.id} value={topic.id} className="min-h-12 whitespace-normal rounded-sm border border-border px-4 py-3 text-left text-sm text-foreground shadow-none transition-colors hover:border-primary hover:bg-secondary/40 data-[state=active]:border-foreground data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:shadow-none motion-reduce:transition-none">
                {topic.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="min-h-[640px] lg:min-h-[590px]">
            {searching && <section aria-label="Search results">
              <p role="status" className="mb-6 text-sm text-muted-foreground">{results.length} {results.length === 1 ? "result" : "results"} for “{query.trim()}”</p>
              {results.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((result) => <li key={`${result.kind}-${result.id}`} className="min-w-0">
                  <article className="flex h-full flex-col gap-5 rounded-sm border border-border bg-secondary/20 p-6">
                    <span className="text-xs text-muted-foreground">{result.kind === "guide" ? "Guide" : "Project"} · {result.category}</span>
                    <h2 className="text-lg font-medium leading-snug text-foreground">{result.title}</h2>
                    <div className="mt-auto">
                      {result.kind === "guide" ? <Button asChild variant="link" className="h-auto justify-start p-0 text-foreground"><Link to={`/blog/${result.id}`}>Read guide <ArrowUpRight className="ml-2 h-4 w-4" /></Link></Button> : <Button variant="link" className="h-auto justify-start p-0 text-foreground" onClick={() => { setSelectedProject(result.id); setTopic("projects"); setQuery(""); }}>View project <ArrowRight className="ml-2 h-4 w-4" /></Button>}
                    </div>
                  </article>
                </li>)}
              </ul> : <p className="text-body text-muted-foreground">No matches found. Try “roller blinds”, “curtains” or “cost”.</p>}
            </section>}
            <div hidden={searching}>
            {learningTopics.map((topic, index) => (
              <TabsContent key={topic.id} value={topic.id} forceMount className={panelClass}>
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
                  <div>
                    <span className="label-uppercase mb-5 flex items-center gap-3 text-primary"><BookOpen className="h-4 w-4" aria-hidden="true" />{String(index + 1).padStart(2, "0")} · {topic.label}</span>
                    <h2 className="heading-section mb-5 text-foreground">{topic.question}</h2>
                    <p className="text-body max-w-md text-muted-foreground">{topic.intro}</p>
                  </div>
                  <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2">
                    {topic.articles.map((article, articleIndex) => (
                      <li key={article.slug}>
                        <Link to={`/blog/${article.slug}`} className="group flex h-full min-h-48 flex-col justify-between gap-6 rounded-sm border border-border bg-secondary/20 p-6 transition-colors hover:border-primary hover:bg-secondary/50 motion-reduce:transition-none">
                          <div>
                            <span className="mb-4 block text-xs text-muted-foreground">{String(articleIndex + 1).padStart(2, "0")}</span>
                            <h3 className="text-lg font-medium leading-snug text-foreground">{article.title}</h3>
                          </div>
                          <span className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{article.readTime} min read</span>
                            <ArrowUpRight className="h-5 w-5 shrink-0 text-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
            ))}

            <TabsContent value="reviews" forceMount className={panelClass}>
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
                <div>
                  <span className="label-uppercase mb-5 block text-primary">06 · Reviews</span>
                  <h2 className="heading-section text-foreground">What do other customers say?</h2>
                </div>
                <div className="border-y border-border py-10 md:py-16">
                  <div className="mb-6 flex items-center gap-5">
                    <span className="text-6xl font-light text-foreground">4.3</span>
                    <div className="flex gap-1 text-primary" aria-label="4.3 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((n) => <Star key={n} className={`h-5 w-5 ${n < 4 ? "fill-current" : ""}`} aria-hidden="true" />)}
                    </div>
                  </div>
                  <p className="mb-8 text-lg leading-relaxed text-muted-foreground">Rated 4.3 on Google by Melbourne homeowners and businesses</p>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <Button asChild size="lg"><Link to="/testimonials">Read customer reviews <ArrowUpRight className="ml-2 h-4 w-4" /></Link></Button>
                    <Button asChild size="lg" variant="outline"><Link to="/projects">See finished projects</Link></Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="projects" forceMount className={panelClass}>
              <div className="mb-10 max-w-2xl">
                <span className="label-uppercase mb-4 block text-primary">Recent projects</span>
                <h2 className="heading-section mb-4 text-foreground">Roller blinds in the real world</h2>
                <p className="text-body text-muted-foreground">How we solved light, height and access problems for a bar, a home and an office.</p>
              </div>
              <div className="grid gap-6 lg:grid-cols-3">
                {clientProjects.filter((project) => !selectedProject || project.id === selectedProject).map((project, index) => (
                  <article key={project.id} id={project.id} className="flex min-w-0 flex-col rounded-sm bg-secondary/40 p-6 md:p-8">
                    <div className="mb-6 flex items-center justify-between gap-3 border-b border-border pb-5">
                      <span className="text-4xl font-light text-primary">{String(index + 1).padStart(2, "0")}</span>
                      <span className="text-xs text-muted-foreground">{project.type}</span>
                    </div>
                    <h3 className="mb-3 text-2xl font-medium text-foreground">{project.name}</h3>
                    <p className="mb-5 flex items-start gap-1.5 text-sm leading-relaxed text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{project.location}</p>
                    <ul className="mb-6 flex flex-wrap gap-2">
                      {project.products.map((product) => <li key={product} className="rounded-sm border border-border bg-background px-3 py-1.5 text-xs leading-relaxed text-foreground">{product}</li>)}
                    </ul>
                    <p className="text-body text-muted-foreground">{project.story}</p>
                    <Button asChild variant="link" className="mt-4 h-auto justify-start p-0 text-foreground"><Link to={`/projects/case-studies/${project.id}`}>View project page <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                    <RollerQuoteCTA />
                  </article>
                ))}
              </div>
            </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </section>

    <section className="section-padding bg-primary text-center">
      <div className="container mx-auto max-w-2xl px-6 lg:px-8">
        <h2 className="heading-section mb-4 text-primary-foreground">Still have a question?</h2>
        <p className="mb-8 text-lg text-primary-foreground/80">Ask us. If people ask it, we'll answer it — and it may become the next guide here.</p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button asChild variant="brass" size="xl"><Link to="/contact">Ask a question <ArrowRight className="ml-2 h-5 w-5" /></Link></Button>
          <Button asChild variant="outline" size="xl" className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground/10"><Link to="/showroom">Visit the showroom</Link></Button>
        </div>
      </div>
    </section>
  </Layout>
  );
};

export default LearningCentrePage;
