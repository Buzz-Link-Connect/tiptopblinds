import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/roman-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/products/curtains/roman-blinds", statusCode: 301 });
  },
});
