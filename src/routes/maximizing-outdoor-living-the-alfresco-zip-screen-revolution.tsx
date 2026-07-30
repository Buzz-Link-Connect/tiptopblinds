import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/maximizing-outdoor-living-the-alfresco-zip-screen-revolution")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/maximizing-outdoor-living-the-alfresco-zip-screen-revolution", statusCode: 301 });
  },
});
