import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/sheer-blinds-for-enhancing-natural-light")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "sheer-blinds-for-enhancing-natural-light" }, statusCode: 301 });
  },
});
