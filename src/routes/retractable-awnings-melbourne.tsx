import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/retractable-awnings-melbourne")({
  beforeLoad: () => {
    throw redirect({ to: "/products/awnings/folding-arm-awnings", statusCode: 301 });
  },
});
