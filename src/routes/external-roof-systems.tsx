import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/external-roof-systems")({
  beforeLoad: () => {
    throw redirect({ to: "/products/outdoor/external-roof-systems", statusCode: 301 });
  },
});
