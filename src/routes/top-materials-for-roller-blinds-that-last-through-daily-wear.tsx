import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/top-materials-for-roller-blinds-that-last-through-daily-wear")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "top-materials-for-roller-blinds-that-last-through-daily-wear" }, statusCode: 301 });
  },
});
