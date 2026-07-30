import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/ultimate-light-control-top-sheer-roller-blinds-options")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/ultimate-light-control-top-sheer-roller-blinds-options", statusCode: 301 });
  },
});
