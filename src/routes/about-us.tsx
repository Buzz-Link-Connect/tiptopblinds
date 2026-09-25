import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL linked from external sites — permanent 301 redirect to the current page.
export const Route = createFileRoute("/about-us")({
  beforeLoad: () => {
    throw redirect({ to: "/about", statusCode: 301 });
  },
});
