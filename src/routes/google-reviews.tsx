import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/google-reviews")({
  beforeLoad: () => {
    throw redirect({ to: "/testimonials", statusCode: 301 });
  },
});
