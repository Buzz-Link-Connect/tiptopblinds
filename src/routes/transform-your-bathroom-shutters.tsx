import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/transform-your-bathroom-shutters")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "transform-your-bathroom-shutters" }, statusCode: 301 });
  },
});
