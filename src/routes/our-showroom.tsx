import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL linked from external sites — permanent 301 redirect to the current page.
export const Route = createFileRoute("/our-showroom")({
  beforeLoad: () => {
    throw redirect({ to: "/showroom", statusCode: 301 });
  },
});
