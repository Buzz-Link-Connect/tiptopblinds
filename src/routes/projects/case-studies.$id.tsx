import { createFileRoute, notFound } from "@tanstack/react-router";
import { findCaseStudy } from "@/data/projectCaseStudies";
import ClientProjectPage from "@/pages/ClientProjectPage";
import EditorialProjectPage from "@/pages/EditorialProjectPage";
import { usesEditorialDesign } from "@/data/caseStudyDesign";
import { caseStudySeo } from "@/lib/caseStudySchema";

export const Route = createFileRoute("/projects/case-studies/$id")({
  loader: ({ params }) => {
    const project = findCaseStudy(params.id);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project | Tiptop Blinds" }, { name: "robots", content: "noindex" }] };
    const { title, description, url, shareImage } = caseStudySeo(loaderData);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:locale", content: "en_AU" },
        ...(shareImage ? [
          { property: "og:image", content: shareImage.url },
          { property: "og:image:width", content: String(shareImage.width) },
          { property: "og:image:height", content: String(shareImage.height) },
          { property: "og:image:alt", content: shareImage.alt },
          { name: "twitter:image", content: shareImage.url },
          { name: "twitter:image:alt", content: shareImage.alt },
        ] : []),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      // The canonical link comes from the root layout, which always points at this path without a query string.
      links: [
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
  return usesEditorialDesign(project.id) ? <EditorialProjectPage project={project} /> : <ClientProjectPage project={project} />;
}
