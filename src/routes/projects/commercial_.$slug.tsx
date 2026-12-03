import { createFileRoute, notFound } from "@tanstack/react-router";
import { findCommercialProject } from "@/data/commercialProjects";
import CommercialProjectDetailPage from "@/pages/CommercialProjectDetailPage";

export const Route = createFileRoute("/projects/commercial_/$slug")({
  loader: ({ params }) => {
    const project = findCommercialProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} | Tiptop Blinds` : "Commercial Project | Tiptop Blinds";
    const description = loaderData?.description ?? "Commercial window furnishing projects by Tiptop Blinds.";
    const url = loaderData ? `https://tiptopblinds.com.au/projects/commercial/${loaderData.slug}` : undefined;
    return { meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
      ...(url ? [{ property: "og:url", content: url }] : [{ name: "robots", content: "noindex" }]),
    ], links: url ? [{ rel: "canonical", href: url }] : [] };
  },
  component: ProjectPage,
  notFoundComponent: () => <p className="section-padding text-center">Project not found.</p>,
  errorComponent: () => <p className="section-padding text-center">This project could not be loaded.</p>,
});

function ProjectPage() {
  return <CommercialProjectDetailPage project={Route.useLoaderData()} />;
}