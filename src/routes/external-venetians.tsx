import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/external-venetians")({
  beforeLoad: () => {
    throw redirect({ to: "/products/outdoor/external-venetians", statusCode: 301 });
  },
});
