import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/venetian-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/products/outdoor/external-venetians", statusCode: 301 });
  },
});
