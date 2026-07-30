import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/products/outdoor/alfresco-zip-screens")({
  beforeLoad: () => {
    throw redirect({ to: "/products/outdoor/zipscreens", statusCode: 301 });
  },
});
