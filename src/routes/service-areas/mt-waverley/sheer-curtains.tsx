import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/service-areas/mt-waverley/sheer-curtains")({
  beforeLoad: () => {
    throw redirect({ href: "/service-areas/mount-waverley/sheer-curtains", statusCode: 301 });
  },
});
