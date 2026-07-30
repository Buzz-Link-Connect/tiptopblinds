import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/spring-into-alfresco-living-with-outdoor-awnings-more")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "spring-into-alfresco-living-with-outdoor-awnings-more" }, statusCode: 301 });
  },
});
