import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/custom-made-blinds-melbourne")({
  beforeLoad: () => {
    throw redirect({ to: "/products/$category", params: { category: "blinds" }, statusCode: 301 });
  },
});
