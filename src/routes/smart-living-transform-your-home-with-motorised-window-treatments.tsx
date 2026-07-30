import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/smart-living-transform-your-home-with-motorised-window-treatments")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "smart-living-transform-your-home-with-motorised-window-treatments" }, statusCode: 301 });
  },
});
