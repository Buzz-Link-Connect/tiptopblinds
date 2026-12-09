import { createFileRoute, notFound } from "@tanstack/react-router";
import { clientProjects } from "@/data/learningCentre";
import ClientProjectPage from "@/pages/ClientProjectPage";

const base = "https://tiptopblinds.com.au/projects/case-studies/";

export const Route = createFileRoute("/projects/case-studies/$id")({
  loader: ({ params }) => {
    const project = clientProjects.find((item) => item.id === params.id);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project | Tiptop Blinds" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.name} | Roller Blinds Project | Tiptop Blinds`;
    const description = loaderData.story.slice(0, 155).replace(/\s+\S*$/, "") + "…";
    const url = base + loaderData.id;
    return {
      meta: [
        { title }, { name: "description", content: description },
        { property: "og:title", content: title }, { property: "og:description", content: description },
        { property: "og:type", content: "article" }, { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Page,
  notFoundComponent: () => <p className="section-padding text-center">Project not found.</p>,
  errorComponent: () => <p className="section-padding text-center">This project could not be loaded.</p>,
});

function Page() {
  return <ClientProjectPage project={Route.useLoaderData()} />;
}
