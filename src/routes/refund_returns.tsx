import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/refund_returns")({
  beforeLoad: () => {
    throw redirect({ to: "/terms", statusCode: 301 });
  },
});
