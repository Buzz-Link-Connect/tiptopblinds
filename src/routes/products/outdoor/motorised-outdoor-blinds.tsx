import { createFileRoute, redirect } from "@tanstack/react-router";

// Old path — permanent 301 to the real motorised outdoor blinds page.
export const Route = createFileRoute("/products/outdoor/motorised-outdoor-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/products/motorisation/motorised-outdoor-blinds", statusCode: 301 });
  },
});
