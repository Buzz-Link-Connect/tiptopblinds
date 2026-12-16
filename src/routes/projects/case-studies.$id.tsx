import { createFileRoute, notFound } from "@tanstack/react-router";
import { findCaseStudy, caseStudySummary } from "@/data/projectCaseStudies";
import ClientProjectPage from "@/pages/ClientProjectPage";
import EditorialProjectPage from "@/pages/EditorialProjectPage";
import { usesEditorialDesign } from "@/data/caseStudyDesign";
import { useSearchParams } from "@/lib/router-compat";

const SITE = "https://tiptopblinds.com.au";
const base = `${SITE}/projects/case-studies/`;

export const Route = createFileRoute("/projects/case-studies/$id")({
  loader: ({ params }) => {
    const project = findCaseStudy(params.id);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project | Tiptop Blinds" }, { name: "robots", content: "noindex" }] };
    const title = loaderData.seoTitle ?? `${loaderData.title} | ${loaderData.suburb} Project | Tiptop Blinds`;
    const full = caseStudySummary(loaderData);
    const description = loaderData.seoDescription ?? (full.length > 158 ? full.slice(0, 155).replace(/\s+\S*$/, "") + "…" : full);
    const url = base + loaderData.id;
    const firstImage = loaderData.media?.find((item) => item.kind !== "video");
    const image = firstImage ? (firstImage.src.startsWith("http") ? firstImage.src : SITE + firstImage.src) : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        ...(firstImage && image ? [
          { property: "og:image", content: image },
          { property: "og:image:alt", content: firstImage.alt },
          { name: "twitter:image", content: image },
        ] : []),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "preload", href: "/fonts/Metropolis-Bold.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      ],
    };
  },
  component: Page,
  notFoundComponent: () => <p className="section-padding text-center">Project not found.</p>,
  errorComponent: () => <p className="section-padding text-center">This project could not be loaded.</p>,
});

function Page() {
  const project = Route.useLoaderData();
  // "?design=editorial" previews the new design on any case study without switching it on.
  const [search] = useSearchParams();
  const editorial = usesEditorialDesign(project.id) || search.get("design") === "editorial";
  return editorial ? <EditorialProjectPage project={project} /> : <ClientProjectPage project={project} />;
}
