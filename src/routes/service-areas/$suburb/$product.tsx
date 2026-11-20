import { createFileRoute, redirect, notFound } from "@tanstack/react-router";
import SuburbSheerCurtainsTemplate from "@/components/suburb-templates/SuburbSheerCurtainsTemplate";
import RestoredSuburbProductTemplate from "@/components/suburb-templates/RestoredSuburbProductTemplate";
import { getSuburbBySlug } from "@/data/serviceAreas";
import { KEPT_SUBURB_PRODUCT_PAGES, resolveSuburbProductRedirect } from "@/lib/legacyRedirects";
import { getRestoredSuburbProduct } from "@/data/restoredSuburbProducts";
import { SHOWROOM_GEO } from "@/data/suburbCoordinates";

// Suburb × product pages were consolidated into suburb hubs. The only page
// still served here is /service-areas/mount-waverley/sheer-curtains; every
// other combination 301s (the server entry also does this before render).
export const Route = createFileRoute("/service-areas/$suburb/$product")({
  beforeLoad: ({ params }) => {
    const path = `/service-areas/${params.suburb}/${params.product}`;
    if (KEPT_SUBURB_PRODUCT_PAGES.has(path)) return;
    const target = resolveSuburbProductRedirect(path) ?? `/service-areas/${params.suburb}`;
    throw redirect({ href: target, statusCode: 301 });
  },
  head: ({ params }) => {
    const page = getRestoredSuburbProduct(params.suburb, params.product);
    const suburb = getSuburbBySlug(params.suburb);
    const title = page && suburb ? `${page.name} ${suburb.name} ${suburb.postcode} | Tiptop Blinds` : "Sheer Curtains Mount Waverley 3149 | Tiptop Blinds";
    const description = page?.description ??
      "Sheer curtains for Mount Waverley homes: S-fold, linen & motorised options. Free measure & quote, or see them at our Clayton showroom.";
    const origin = "https://tiptopblinds.com.au";
    const path = `/service-areas/${params.suburb}/${params.product}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      ...(page && suburb ? { scripts: [{ type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org", "@graph": [
          { "@type": ["LocalBusiness", "HomeAndConstructionBusiness"], "@id": `${origin}/#business`, name: "Tiptop Blinds", url: origin, telephone: "(03) 9544 4999", address: { "@type": "PostalAddress", streetAddress: "46–50 Buckland Street", addressLocality: "Clayton", addressRegion: "VIC", postalCode: "3168", addressCountry: "AU" }, geo: { "@type": "GeoCoordinates", latitude: SHOWROOM_GEO.latitude, longitude: SHOWROOM_GEO.longitude }, areaServed: { "@type": "City", name: suburb.name } },
          { "@type": "Service", name: `${page.name} in ${suburb.name}`, url: `${origin}${path}`, provider: { "@id": `${origin}/#business` }, areaServed: { "@type": "City", name: suburb.name } },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: origin },
            { "@type": "ListItem", position: 2, name: "Service Areas", item: `${origin}/service-areas` },
            { "@type": "ListItem", position: 3, name: suburb.name, item: `${origin}/service-areas/${suburb.slug}` },
            { "@type": "ListItem", position: 4, name: page.name, item: `${origin}${path}` },
          ] },
        ],
      }) }] } : {}),
    };
  },
  component: SuburbProduct,
});

function SuburbProduct() {
  const { suburb: suburbSlug, product } = Route.useParams();
  const suburb = getSuburbBySlug(suburbSlug);
  if (!suburb) throw notFound();
  const page = getRestoredSuburbProduct(suburbSlug, product);
  if (page) return <RestoredSuburbProductTemplate page={page} suburb={suburb} />;
  return <SuburbSheerCurtainsTemplate suburb={suburb} />;
}
