import { Link } from "@/lib/router-compat";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import RollerQuoteCTA from "@/components/roller/RollerQuoteCTA";
import { clientProjects, type ClientProject } from "@/data/learningCentre";

export default function ClientProjectPage({ project }: { project: ClientProject }) {
  const position = clientProjects.findIndex((item) => item.id === project.id);
  const next = clientProjects[(position + 1) % clientProjects.length];
  const url = `https://tiptopblinds.com.au/projects/case-studies/${project.id}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", "@id": `${url}#project`, name: project.name, url, text: project.story, locationCreated: { "@type": "Place", name: `${project.location.split(" · ")[0]}, VIC` }, creator: { "@type": "Organization", name: "Tiptop Blinds", url: "https://tiptopblinds.com.au" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
        { "@type": "ListItem", position: 2, name: "Learning Centre", item: "https://tiptopblinds.com.au/learning-centre" },
        { "@type": "ListItem", position: 3, name: project.name, item: url },
      ] },
    ],
  };
  const details = [
    { label: "Location", value: project.location },
    { label: "Project type", value: project.type },
    { label: "Products", value: project.products.join(", ") },
  ];
  return <Layout>
    <article>
      <header className="pt-32 pb-10 md:pt-40">
        <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
          <Link to="/learning-centre" className="label-uppercase block mb-6">Projects</Link>
          <h1 className="heading-display text-foreground mb-10">{project.name}</h1>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-border py-6">{details.map((d) => <div key={d.label} className="min-w-0"><dt className="label-uppercase mb-2">{d.label}</dt><dd className="text-body text-foreground">{d.value}</dd></div>)}</dl>
        </div>
      </header>
      <section className="pb-16">
        <div className="container mx-auto px-6 lg:px-8 max-w-3xl space-y-6">
          <p className="text-body">{project.story}</p>
          <p className="text-body">Planning something similar? See our <Link to="/products/blinds/roller-blinds" className="underline underline-offset-4 text-foreground">roller blinds</Link> or <Link to="/contact" className="underline underline-offset-4 text-foreground">contact the Tiptop Blinds team</Link>.</p>
          <RollerQuoteCTA />
        </div>
      </section>
      <nav aria-label="More projects" className="container mx-auto px-6 lg:px-8 max-w-5xl pb-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
        <Button asChild variant="outline"><Link to="/learning-centre"><ArrowLeft className="w-4 h-4 mr-2" />All Projects</Link></Button>
        {next && next.id !== project.id && <Button asChild variant="outline" className="max-w-full h-auto whitespace-normal py-2"><Link to={`/projects/case-studies/${next.id}`}>Next: {next.name}<ArrowRight className="w-4 h-4 ml-2" /></Link></Button>}
      </nav>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </Layout>;
}
