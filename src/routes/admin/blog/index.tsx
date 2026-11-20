import { createFileRoute } from "@tanstack/react-router";
import AdminBlog from "@/pages/admin/AdminBlog";

export const Route = createFileRoute("/admin/blog/")({
  head: () => ({
    meta: [
      { title: "Manage Blog | Tiptop Blinds" },
      { property: "og:title", content: "Manage Blog | Tiptop Blinds" },
    ],
  }),
  component: AdminBlog,
});
