import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";
import RecentProjects from "@/components/RecentProjects";

export interface HubLink {
  to: string;
  name: string;
  blurb: string;
}

export interface CategoryHubContent {
  label: string;
  heading: string;
  intro: string[];
  links: HubLink[];
}

const CategoryHubPage = ({ content, showRecentProjects = false }: { content: CategoryHubContent; showRecentProjects?: boolean }) => {
  useWebMCP({
    name: "list_visible_products",
    description: "Read product names, descriptions and links shown on the current product range page.",
    annotations: { readOnlyHint: true },
    execute: () => runWebMCPTool("list_visible_products", () => content.links.map(link => `${link.name}: ${link.blurb} ${link.to}`).join("\n")),
  });
  return (
  <Layout>
    <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
      <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
        <span className="label-uppercase block mb-4">{content.label}</span>
        <h1 className="heading-display text-foreground mb-8">{content.heading}</h1>
        {content.intro.map((p, i) => (
          <p key={i} className="text-body mb-5">
            {p}
          </p>
        ))}
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto px-6 lg:px-8">
        <h2 className="heading-section text-foreground mb-10 text-center">Explore the range</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="group block p-8 bg-secondary rounded-sm hover:bg-secondary/80 transition-colors"
            >
              <span className="heading-subsection text-foreground flex items-center justify-between mb-3">
                {l.name}
                <ArrowRight className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
              </span>
              <span className="text-body block">{l.blurb}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {showRecentProjects && <RecentProjects productTags={["motorised-roller-blinds"]} productName="Motorised blind" />}

    <section className="section-padding bg-primary">
      <div className="container mx-auto px-6 lg:px-8 text-center">
        <h2 className="heading-section text-primary-foreground mb-6">Book a Free Measure &amp; Quote</h2>
        <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
          We come to your home anywhere in Melbourne, measure every window and give you a clear,
          factory-direct price.
        </p>
        <Button asChild variant="brass" size="xl">
          <Link to="/contact">
            Book Your Free Measure
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </Button>
      </div>
    </section>
  </Layout>
  );
};

export default CategoryHubPage;
