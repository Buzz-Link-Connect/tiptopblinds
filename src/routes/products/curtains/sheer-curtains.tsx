import { createFileRoute } from "@tanstack/react-router";
import SheerCurtainsPage from "@/pages/SheerCurtainsPage";

export const Route = createFileRoute("/products/curtains/sheer-curtains")({
  component: SheerCurtainsPage,
});
