import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/window-treatment-trends-elevate-your-home-decor")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "window-treatment-trends-elevate-your-home-decor" }, statusCode: 301 });
  },
});
