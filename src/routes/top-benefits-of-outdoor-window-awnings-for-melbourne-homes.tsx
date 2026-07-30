import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/top-benefits-of-outdoor-window-awnings-for-melbourne-homes")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "top-benefits-of-outdoor-window-awnings-for-melbourne-homes" }, statusCode: 301 });
  },
});
