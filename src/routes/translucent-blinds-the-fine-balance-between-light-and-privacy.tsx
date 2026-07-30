import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/translucent-blinds-the-fine-balance-between-light-and-privacy")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "translucent-blinds-the-fine-balance-between-light-and-privacy" }, statusCode: 301 });
  },
});
