import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/sheer-curtains")({
  beforeLoad: () => {
    throw redirect({ to: "/products/curtains/sheer-curtains", statusCode: 301 });
  },
});
