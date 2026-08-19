import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/blockout-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/products/blinds/blockout-blinds", statusCode: 301 });
  },
});
