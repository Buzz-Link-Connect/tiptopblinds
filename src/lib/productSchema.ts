const SITE_ORIGIN = "https://tiptopblinds.com.au";

/** Case-study materials are references, not purchasable Product snippets. */
export function caseStudyProductMentions(products: ReadonlyArray<{ name: string; detail?: string }>) {
  return products.map((product) => ({
    "@type": "Thing",
    name: product.name,
    ...(product.detail && { description: product.detail }),
  }));
}

/** Builds Product JSON-LD for a product page's head() scripts array. */
export function productJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  image?: string;
}) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: opts.name,
    description: opts.description,
    url: `${SITE_ORIGIN}${opts.path}`,
    ...(opts.image
      ? { image: [opts.image.startsWith("http") ? opts.image : `${SITE_ORIGIN}${opts.image}`] }
      : {}),
    brand: { "@type": "Brand", name: "Tiptop Blinds" },
    category: "Window Furnishings",
    areaServed: "Melbourne, Victoria, Australia",
    offers: {
      "@type": "Offer",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      url: `${SITE_ORIGIN}${opts.path}`,
      seller: { "@type": "Organization", name: "Tiptop Blinds" },
    },
  });
}
