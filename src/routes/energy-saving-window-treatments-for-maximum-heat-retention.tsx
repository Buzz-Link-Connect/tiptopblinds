import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/energy-saving-window-treatments-for-maximum-heat-retention")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "energy-saving-window-treatments-for-maximum-heat-retention" }, statusCode: 301 });
  },
});
