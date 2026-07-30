import { createFileRoute } from "@tanstack/react-router";
import SuburbProductPage from "@/pages/SuburbProductPage";
import { getSuburbBySlug } from "@/data/serviceAreas";
import { productCategories } from "@/data/products";

export const Route = createFileRoute("/service-areas/$suburb/$product")({
  head: ({ params }) => {
    const suburb = getSuburbBySlug(params.suburb);
    let subProduct = null;
    let category = null;
    for (const cat of productCategories) {
      const found = cat.subProducts.find((sp) => sp.slug === params.product);
      if (found) {
        subProduct = found;
        category = cat;
        break;
      }
    }
    if (!suburb || !subProduct || !category) {
      return {
        meta: [
          { title: "Page not found | Tip Top Blinds" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${subProduct.name} Shop ${suburb.name} ${suburb.postcode} | ${category.name} Store Near You | Tip Top Blinds`;
    const description = `Looking for a ${category.name.toLowerCase()} shop near ${suburb.name}? Tiptop Blinds — Melbourne's local ${subProduct.name.toLowerCase()} store. Free measure, expert install. Call (03) 9544 4999.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: SuburbProductPage,
});
