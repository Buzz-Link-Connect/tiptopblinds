import { createFileRoute } from "@tanstack/react-router";
import AdminBlogBulkUpload from "@/pages/admin/AdminBlogBulkUpload";

export const Route = createFileRoute("/admin/blog/bulk")({
  component: AdminBlogBulkUpload,
});
