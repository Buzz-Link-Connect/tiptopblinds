import { useState } from "react";
import { Link } from "@/lib/router-compat";
import Layout from "@/components/layout/Layout";
import LazyImage from "@/components/LazyImage";
import Lightbox from "@/components/Lightbox";
import { Button } from "@/components/ui/button";
import CommercialProjectCTA from "@/components/CommercialProjectCTA";
import type { CommercialProject } from "@/data/commercialProjects";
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
  return <Layout>
    <section className="pt-32 pb-12 md:pt-40 bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <Link to="/projects/commercial" className="label-uppercase block mb-6">Commercial Projects</Link>
        <h1 className="heading-display text-foreground max-w-5xl mb-8">{project.title}</h1>
      </div>
      {hero && <img src={hero} alt={project.title} fetchPriority="high" className="w-full max-h-[70vh] object-cover" />}
    </section>
    <section className="section-padding">
      <div className="container mx-auto px-6 lg:px-8 grid md:grid-cols-[1fr_2fr] gap-10">
        <dl className="space-y-6">{project.details.map(detail => <div key={detail.label}><dt className="label-uppercase mb-2">{detail.label}</dt><dd className="text-body">{detail.value}</dd></div>)}</dl>
        <div className="space-y-6">{project.paragraphs.map((paragraph, index) => <p key={index} className="text-body">{paragraph}</p>)}{isRollerProject(project.paragraphs.join(" ")) && <RollerQuoteCTA />}</div>
      </div>
    </section>
    {images.length > 0 && <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <h2 className="heading-section mb-8">Project Gallery</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{images.map((image, index) => <Button key={image.src} variant="ghost" aria-label={`Open ${image.alt}`} onClick={() => setCurrentIndex(index)} className="p-0 h-auto aspect-[4/3] w-full overflow-hidden rounded-sm"><LazyImage src={image.src} alt={image.alt} className="w-full h-full object-cover" /></Button>)}</div>
      </div>
    </section>}
    <Lightbox images={images} currentIndex={currentIndex} onClose={() => setCurrentIndex(null)} onNavigate={setCurrentIndex} />
    <CommercialProjectCTA />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </Layout>;
}