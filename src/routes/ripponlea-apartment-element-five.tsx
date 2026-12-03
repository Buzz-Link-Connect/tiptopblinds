import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/ripponlea-apartment-element-five")({
  beforeLoad: () => {
    throw redirect({ to: "/projects/commercial/$slug", params: { slug: "ripponlea-apartment-element-five" }, statusCode: 301 });
  },
});
