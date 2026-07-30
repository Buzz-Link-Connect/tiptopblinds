import { createFileRoute } from "@tanstack/react-router";
import DoubleCurtainsPage from "@/pages/DoubleCurtainsPage";

export const Route = createFileRoute("/products/curtains/double-curtains")({
  component: DoubleCurtainsPage,
});
