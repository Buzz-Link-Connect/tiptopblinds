import { caseStudyProductCategories, type CaseStudy } from "@/data/projectCaseStudies";
import { learningTopics } from "@/data/learningCentre";

const inLearningCentre = (slug: string) =>
  learningTopics.some((topic) => topic.articles.some((article) => article.slug === slug));

/**
 * The price guide that matches what a project actually used.
 * Returns null when the Learning Centre has no guide for that product, so a
 * louvre roof or shutter project never points at the roller blind guide.
 */
export function caseStudyPriceGuide(project: Pick<CaseStudy, "products" | "productCategories">): { href: string; label: string } | null {
  const categories = caseStudyProductCategories(project);
  const guide = categories.includes("roller-blinds")
    ? { slug: "roller-blinds-cost-melbourne", label: "Read our roller blind price guide" }
    : project.products.some((product) => /folding arm/i.test(product.name))
      ? { slug: "folding-arm-awnings-pricing-melbourne", label: "Read our folding arm awning pricing guide" }
      : categories.includes("zipscreens")
        ? { slug: "outdoor-blinds-cost-melbourne", label: "Read our outdoor blinds price guide" }
        : null;
  return guide && inLearningCentre(guide.slug) ? { href: `/blog/${guide.slug}`, label: guide.label } : null;
}
