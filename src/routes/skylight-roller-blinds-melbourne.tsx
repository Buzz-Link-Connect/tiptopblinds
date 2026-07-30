import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/skylight-roller-blinds-melbourne")({
  beforeLoad: () => {
    throw redirect({ to: "/products/blinds/skylight-blinds", statusCode: 301 });
  },
});
