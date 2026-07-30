import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/discover-the-innovative-features-of-motorised-roller-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/discover-the-innovative-features-of-motorised-roller-blinds", statusCode: 301 });
  },
});
