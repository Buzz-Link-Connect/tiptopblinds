import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/shop-range-test")({
  beforeLoad: () => {
    throw redirect({ to: "/products", statusCode: 301 });
  },
});
