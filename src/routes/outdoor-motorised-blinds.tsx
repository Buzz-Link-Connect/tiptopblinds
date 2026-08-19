import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/outdoor-motorised-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/products/motorisation/motorised-outdoor-blinds", statusCode: 301 });
  },
});
