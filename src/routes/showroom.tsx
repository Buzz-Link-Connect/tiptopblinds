import { createFileRoute } from "@tanstack/react-router";
import Showroom from "@/pages/Showroom";
import { SHOWROOM_TITLE, SHOWROOM_DESCRIPTION, SHOWROOM_SCHEMA } from "@/data/showroomSeo";

export const Route = createFileRoute("/showroom")({
  head: () => ({
    meta: [
      { title: SHOWROOM_TITLE },
      { name: "description", content: SHOWROOM_DESCRIPTION },
      { property: "og:title", content: SHOWROOM_TITLE },
      { property: "og:description", content: SHOWROOM_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: SHOWROOM_TITLE },
      { name: "twitter:description", content: SHOWROOM_DESCRIPTION },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(SHOWROOM_SCHEMA) }],
  }),
  component: Showroom,
});
