import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/mount-waverley-sheer-curtains")({
  beforeLoad: () => {
    throw redirect({ href: "/service-areas/mount-waverley/sheer-curtains", statusCode: 301 });
  },
});
