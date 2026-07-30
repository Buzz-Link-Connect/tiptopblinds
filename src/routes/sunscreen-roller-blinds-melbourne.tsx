import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/sunscreen-roller-blinds-melbourne")({
  beforeLoad: () => {
    throw redirect({ to: "/products/blinds/roller-blinds", statusCode: 301 });
  },
});
