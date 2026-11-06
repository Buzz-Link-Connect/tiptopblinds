import { createFileRoute } from "@tanstack/react-router";
import Auth from "@/pages/Auth";
import { oauthReturnPath } from "@/lib/oauth-return-path";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({ next: oauthReturnPath(search.next ?? "/admin/blog") }),
  head: () => ({
    meta: [
      { title: "Admin Sign In | Tip Top Blinds" },
      { property: "og:title", content: "Admin Sign In | Tip Top Blinds" },
      { name: "description", content: "Sign in to your Tip Top Blinds account." },
      { property: "og:description", content: "Sign in to your Tip Top Blinds account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Auth,
});
