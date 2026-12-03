import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/la-trobe-university-nursing-school")({
  beforeLoad: () => {
    throw redirect({ to: "/projects/commercial/$slug", params: { slug: "la-trobe-university-nursing-school" }, statusCode: 301 });
  },
});
