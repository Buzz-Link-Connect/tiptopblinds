import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/patio-awnings-vs-pergola-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/patio-awnings-vs-pergola-blinds", statusCode: 301 });
  },
});
