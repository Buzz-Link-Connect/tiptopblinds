import { createFileRoute } from "@tanstack/react-router";
import ProductCategory from "@/pages/ProductCategory";
import { getProductBySlug } from "@/data/products";

export const Route = createFileRoute("/products/$category/")({
  head: ({ params }) => {
    const product = getProductBySlug(params.category);
    if (!product) {
      return {
        meta: [
          { title: "Product not found | Tiptop Blinds" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${product.name} | Tiptop Blinds`;
    const description = product.description.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: `${product.name} — Tiptop Blinds` },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ProductCategory,
});
