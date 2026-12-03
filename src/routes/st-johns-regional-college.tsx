import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/st-johns-regional-college")({
  beforeLoad: () => {
    throw redirect({ to: "/projects/commercial/$slug", params: { slug: "st-johns-regional-college" }, statusCode: 301 });
  },
});
