import { createFileRoute } from "@tanstack/react-router";
import AdminBlogBulkUpload from "@/pages/admin/AdminBlogBulkUpload";

export const Route = createFileRoute("/admin/blog/bulk")({
  head: () => ({
    meta: [
      { title: "Bulk Upload Blog Posts | Tip Top Blinds" },
      { property: "og:title", content: "Bulk Upload Blog Posts | Tip Top Blinds" },
    ],
  }),
  component: AdminBlogBulkUpload,
});
