import { caseStudyProductCategories, type CaseStudy, type ProductCategory } from "@/data/projectCaseStudies";

const SITE = "https://tiptopblinds.com.au";

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "roller-blinds": "Roller Blinds",
  curtains: "Curtains",
  "plantation-shutters": "Plantation Shutters",
  "roman-blinds": "Roman Blinds",
  awnings: "Awnings",
  zipscreens: "Zipscreens",
  "roof-systems": "Roof Systems",
};

/**
 * Service entity for a case study: names the product types installed and the
 * suburb they were installed in. A Service, not a Product, because a finished
 * project is not something a visitor can buy.
 */
export function caseStudyService(project: CaseStudy) {
  const url = `${SITE}/projects/case-studies/${project.id}`;
  const categories = caseStudyProductCategories(project).map((category) => CATEGORY_LABELS[category]);
  const productNames = project.products.map((product) => product.name);
  const lead = categories.includes("Roller Blinds") ? "Roller Blinds" : categories[0] ?? productNames[0] ?? "Window Furnishings";
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: `${lead} in ${project.suburb}`,
    serviceType: [...new Set([...categories, ...productNames])],
    description: project.summary ?? `${productNames.join(", ")} supplied and installed by Tiptop Blinds in ${project.suburb}.`,
    url,
    provider: { "@id": `${SITE}/#business` },
    areaServed: {
      "@type": "City",
      name: project.suburb,
      address: {
        "@type": "PostalAddress",
        addressLocality: project.suburb,
        ...(project.postcode ? { postalCode: project.postcode } : {}),
        addressRegion: "VIC",
        addressCountry: "AU",
      },
    },
  };
}
