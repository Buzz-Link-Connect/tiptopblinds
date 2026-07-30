import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/combining-roller-blinds-with-sheer-curtains-for-a-stylish-home")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "combining-roller-blinds-with-sheer-curtains-for-a-stylish-home" }, statusCode: 301 });
  },
});
