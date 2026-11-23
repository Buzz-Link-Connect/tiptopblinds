import { createFileRoute, redirect } from "@tanstack/react-router";

// Merged into the /products/blinds hub (SEO batch 7). The server answers with a
// 301 from legacyRedirects before rendering; this covers client navigation.
export const Route = createFileRoute("/custom-blinds-melbourne")({
  beforeLoad: () => {
    throw redirect({ to: "/products/$category", params: { category: "blinds" }, statusCode: 301 });
  },
});
