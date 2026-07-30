import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/beyond-the-shade-awnings-that-redefine-outdoor-living")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "beyond-the-shade-awnings-that-redefine-outdoor-living" }, statusCode: 301 });
  },
});
