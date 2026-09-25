import { createFileRoute } from "@tanstack/react-router";
import ProductCategory from "@/pages/ProductCategory";
import { getProductBySlug } from "@/data/products";
import { CATEGORY_SEO } from "@/data/categorySeo";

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
    const seo = CATEGORY_SEO[params.category];
    const title = seo?.title ?? `${product.name} | Tiptop Blinds`;
    const description = seo?.description ?? product.description.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ProductCategory,
});
