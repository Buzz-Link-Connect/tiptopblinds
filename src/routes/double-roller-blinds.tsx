import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/double-roller-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/products/blinds/double-roller-blinds", statusCode: 301 });
  },
});
