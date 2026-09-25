import { createFileRoute, redirect } from "@tanstack/react-router";
import SuburbSheerCurtainsTemplate from "@/components/suburb-templates/SuburbSheerCurtainsTemplate";
import { getSuburbBySlug } from "@/data/serviceAreas";
import { KEPT_SUBURB_PRODUCT_PAGES, resolveSuburbProductRedirect } from "@/lib/legacyRedirects";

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
  head: () => {
    const title = "Sheer Curtains Mount Waverley 3149 | Tip Top Blinds";
    const description =
      "Sheer curtains for Mount Waverley homes: S-fold, linen & motorised options. Free measure & quote, or see them at our Clayton showroom.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: MountWaverleySheerCurtains,
});

function MountWaverleySheerCurtains() {
  const suburb = getSuburbBySlug("mount-waverley")!;
  return <SuburbSheerCurtainsTemplate suburb={suburb} />;
}
