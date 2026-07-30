import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/zipscreen-blinds-melbourne")({
  beforeLoad: () => {
    throw redirect({ to: "/products/outdoor/zipscreens", statusCode: 301 });
  },
});
