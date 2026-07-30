import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL — permanent redirect preserved from the original route config.
export const Route = createFileRoute("/transforming-light-the-art-and-science-behind-tiptop-blinds")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/$slug", params: { slug: "transforming-light-the-art-and-science-behind-tiptop-blinds" }, statusCode: 301 });
  },
});
