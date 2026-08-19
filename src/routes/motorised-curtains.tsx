import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/motorised-curtains")({
  beforeLoad: () => {
    throw redirect({ to: "/products/motorisation/motorised-curtains", statusCode: 301 });
  },
});
