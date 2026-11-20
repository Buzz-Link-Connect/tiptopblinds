import { createFileRoute, notFound } from "@tanstack/react-router";
import ProductDetail from "@/pages/ProductDetail";
import { getProductBySlug, getSubProductBySlug } from "@/data/products";
import { PRODUCT_SEO } from "@/data/productSeo";

export const Route = createFileRoute("/products/$category/$product")({
  // Unknown slugs must return a real HTTP 404 (not a 200 "not found" page).
  beforeLoad: ({ params }) => {
    if (!getProductBySlug(params.category) || !getSubProductBySlug(params.category, params.product)) {
      throw notFound();
    }
  },
  head: ({ params }) => {
    const category = getProductBySlug(params.category);
    const subProduct = getSubProductBySlug(params.category, params.product);
    if (!category || !subProduct) {
      return {
        meta: [
          { title: "Product not found | Tiptop Blinds" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const seo = PRODUCT_SEO[`${params.category}/${params.product}`];
    const title = seo?.title ?? `${subProduct.name} | ${category.name} | Tiptop Blinds`;
    const description = seo?.description ?? subProduct.description.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: seo?.title ?? `${subProduct.name} — Tiptop Blinds` },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
      ],
    };
  },
  component: ProductDetail,
});
