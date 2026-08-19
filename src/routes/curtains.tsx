import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/curtains")({
  beforeLoad: () => {
    throw redirect({ to: "/products/$category", params: { category: "curtains" }, statusCode: 301 });
  },
});
