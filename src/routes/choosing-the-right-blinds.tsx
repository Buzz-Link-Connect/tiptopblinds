import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/choosing-the-right-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "choosing-the-right-blinds" }, statusCode: 301 });
  },
});
