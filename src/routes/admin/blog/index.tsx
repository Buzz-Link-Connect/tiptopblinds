import { createFileRoute } from "@tanstack/react-router";
import AdminBlog from "@/pages/admin/AdminBlog";

export const Route = createFileRoute("/admin/blog/")({
  head: () => ({
    meta: [
      { title: "Manage Blog | Tip Top Blinds" },
      { property: "og:title", content: "Manage Blog | Tip Top Blinds" },
    ],
  }),
  component: AdminBlog,
});
