import { useState } from "react";
import { Link } from "@/lib/router-compat";
import Layout from "@/components/layout/Layout";
import Lightbox from "@/components/Lightbox";
import { Button } from "@/components/ui/button";
import CommercialProjectCTA from "@/components/CommercialProjectCTA";
import { commercialProjects, type CommercialProject } from "@/data/commercialProjects";
import { ArrowLeft, ArrowRight } from "lucide-react";
import RollerQuoteCTA from "@/components/roller/RollerQuoteCTA";
import { isRollerProject } from "@/lib/rollerQuoteLinks";

export default function CommercialProjectDetailPage({ project }: { project: CommercialProject }) {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const images = project.images.map((src, index) => ({ src, alt: `${project.title} — photo ${index + 1}` }));
  const hero = project.images[project.heroIndex];
  const url = `https://tiptopblinds.com.au/projects/commercial/${project.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", "@id": `${url}#project`, name: project.title, url, description: project.description, text: project.paragraphs.join("\n\n"), creator: { "@type": "Organization", name: "Tiptop Blinds", url: "https://tiptopblinds.com.au" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
        { "@type": "ListItem", position: 2, name: "Commercial Projects", item: "https://tiptopblinds.com.au/projects/commercial" },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ] },
    ],
  };
  const position = commercialProjects.findIndex(item => item.slug === project.slug);
  const next = commercialProjects[(position + 1) % commercialProjects.length];
  const gallery = images.filter((_, index) => index !== project.heroIndex);
  return <Layout>
    <article>
    <header className="pt-32 pb-10 md:pt-40">
      <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
        <Link to="/projects/commercial" className="label-uppercase block mb-6">Commercial Projects</Link>
        <h1 className="heading-display text-foreground mb-10">{project.title}</h1>
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-border py-6">{project.details.map(detail => <div key={detail.label} className="min-w-0"><dt className="label-uppercase mb-2">{detail.label}</dt><dd className="text-body text-foreground">{detail.value}</dd></div>)}</dl>
      </div>
    </header>
    <section className="pb-12">
      <div className="container mx-auto px-6 lg:px-8 max-w-3xl space-y-6">
        {project.paragraphs.map((paragraph, index) => <p key={index} className="text-body">{paragraph}</p>)}
        {isRollerProject(project.paragraphs.join(" ")) && <RollerQuoteCTA />}
        <p className="text-body">Planning a similar project? <Link to="/contact" className="underline underline-offset-4 text-foreground">Contact the Tiptop Blinds team</Link> for a free measure and quote.</p>
      </div>
    </section>
    {images.length > 0 && <section className="pb-16" aria-label="Project photos">
      <div className="container mx-auto px-6 lg:px-8 max-w-5xl space-y-6">
        {hero && <Button variant="ghost" aria-label={`Open ${images[project.heroIndex].alt}`} onClick={() => setCurrentIndex(project.heroIndex)} className="block p-0 h-auto w-full overflow-hidden rounded-sm"><img src={hero} alt={images[project.heroIndex].alt} fetchPriority="high" className="block w-full max-h-[80vh] object-cover" /></Button>}
        {gallery.length > 0 && <div className="grid sm:grid-cols-2 gap-6">{gallery.map(image => { const index = images.indexOf(image); return <Button key={image.src} variant="ghost" aria-label={`Open ${image.alt}`} onClick={() => setCurrentIndex(index)} className="block p-0 h-auto w-full overflow-hidden rounded-sm"><img src={image.src} alt={image.alt} loading="lazy" className="block w-full aspect-[4/5] object-cover" /></Button>; })}</div>}
      </div>
    </section>}
    <nav aria-label="More projects" className="container mx-auto px-6 lg:px-8 max-w-5xl pb-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
      <Button asChild variant="outline"><Link to="/projects/commercial"><ArrowLeft className="w-4 h-4 mr-2" />All Projects</Link></Button>
      {next && next.slug !== project.slug && <Button asChild variant="outline" className="max-w-full h-auto whitespace-normal py-2"><Link to={`/projects/commercial/${next.slug}`}>Next: {next.title}<ArrowRight className="w-4 h-4 ml-2" /></Link></Button>}
    </nav>
    </article>
    <Lightbox images={images} currentIndex={currentIndex} onClose={() => setCurrentIndex(null)} onNavigate={setCurrentIndex} />
    <CommercialProjectCTA />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </Layout>;
}