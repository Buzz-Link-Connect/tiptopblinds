import { createFileRoute } from "@tanstack/react-router";
import Auth from "@/pages/Auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Sign In | Tip Top Blinds" },
      { property: "og:title", content: "Admin Sign In | Tip Top Blinds" },
    ],
  }),
  component: Auth,
});
