import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/what-are-the-popular-options-for-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "what-are-the-popular-options-for-blinds" }, statusCode: 301 });
  },
});
