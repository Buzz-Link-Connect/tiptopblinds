import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/why-blackout-blinds-are-your-best-bet-for-rest")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "why-blackout-blinds-are-your-best-bet-for-rest" }, statusCode: 301 });
  },
});
