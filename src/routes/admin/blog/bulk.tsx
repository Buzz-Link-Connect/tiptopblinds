import { createFileRoute } from "@tanstack/react-router";
import AdminBlogBulkUpload from "@/pages/admin/AdminBlogBulkUpload";

export const Route = createFileRoute("/admin/blog/bulk")({
  head: () => ({
    meta: [
      { title: "Bulk Upload Blog Posts | Tiptop Blinds" },
      { property: "og:title", content: "Bulk Upload Blog Posts | Tiptop Blinds" },
    ],
  }),
  component: AdminBlogBulkUpload,
});
