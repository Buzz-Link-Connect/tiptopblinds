import { createFileRoute } from "@tanstack/react-router";
import ProductCategory from "@/pages/ProductCategory";

export const Route = createFileRoute("/products/$category/")({
  component: ProductCategory,
});
