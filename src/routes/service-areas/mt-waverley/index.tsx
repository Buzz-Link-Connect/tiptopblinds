import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/service-areas/mt-waverley/")({
  beforeLoad: () => {
    throw redirect({ to: "/service-areas/$suburb", params: { suburb: "mount-waverley" }, statusCode: 301 });
  },
});
