import { createFileRoute } from "@tanstack/react-router";
import AwningsPage from "@/pages/AwningsPage";

export const Route = createFileRoute("/products/awnings/")({
  component: AwningsPage,
});
