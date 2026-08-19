import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL from the previous website — permanent 301 redirect to the current page.
export const Route = createFileRoute("/motorisarion-accessories")({
  beforeLoad: () => {
    throw redirect({ to: "/products/$category", params: { category: "motorisation" }, statusCode: 301 });
  },
});
