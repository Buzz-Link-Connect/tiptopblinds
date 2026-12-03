import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/commercial-projects")({
  beforeLoad: () => {
    throw redirect({ to: "/projects/commercial", statusCode: 301 });
  },
});
