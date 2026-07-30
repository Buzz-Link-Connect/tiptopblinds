import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/sheer-curtains-mount-waverley")({
  beforeLoad: () => {
    throw redirect({ to: "/service-areas/$suburb/$product", params: { suburb: "mount-waverley", product: "sheer-curtains" }, statusCode: 301 });
  },
});
