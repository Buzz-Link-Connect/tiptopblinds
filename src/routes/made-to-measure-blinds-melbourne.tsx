import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/made-to-measure-blinds-melbourne")({
  beforeLoad: () => {
    throw redirect({ to: "/products/blinds", statusCode: 301 });
  },
});
