import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/parkdale-yacht-club")({
  beforeLoad: () => {
    throw redirect({ to: "/projects/commercial/$slug", params: { slug: "parkdale-yacht-club" }, statusCode: 301 });
  },
});
