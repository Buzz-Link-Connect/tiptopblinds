import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/thermal-insulation-how-blinds-and-curtains-enhance-efficiency")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "thermal-insulation-how-blinds-and-curtains-enhance-efficiency" }, statusCode: 301 });
  },
});
