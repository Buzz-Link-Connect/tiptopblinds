import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/discover-the-benefits-of-blockout-roller-blinds-melbourne")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "discover-the-benefits-of-blockout-roller-blinds-melbourne" }, statusCode: 301 });
  },
});
