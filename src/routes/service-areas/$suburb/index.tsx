import { createFileRoute, notFound } from "@tanstack/react-router";
import SuburbPage from "@/pages/SuburbPage";
import RollerSuburbPage from "@/pages/RollerSuburbPage";
import { getRollerSuburbPage } from "@/data/rollerProjects";
import { getAllSuburbs, getSuburbBySlug } from "@/data/serviceAreas";
import { SHOWROOM_SCHEMA } from "@/data/showroomSeo";

// Rotating phrasing so each hub's description reads differently (all <=155 chars).
const DESCRIPTION_TEMPLATES: Array<(name: string) => string> = [
  (n) => `Custom blinds, curtains & shutters for ${n} homes. Free measure & quote, or visit our Clayton showroom. Made factory-direct in Melbourne.`,
  (n) => `Made-to-measure blinds and curtains in ${n}. Book a free measure & quote at home or see every fabric at our Clayton showroom.`,
  (n) => `${n} blinds, curtains, shutters & awnings, made in our Clayton factory. Free measure & quote. See it all at our Clayton showroom.`,
  (n) => `Looking for blinds or curtains in ${n}? Get a free measure & quote at home, or compare styles in person at our Clayton showroom.`,
  (n) => `Factory-direct blinds and curtains for ${n}. Free measure & quote, expert install, and a Clayton showroom to see it all first.`,
];

export const Route = createFileRoute("/service-areas/$suburb/")({
  // Unknown suburbs must return a real HTTP 404.
  beforeLoad: ({ params }) => {
    if (!getSuburbBySlug(params.suburb) && !getRollerSuburbPage(params.suburb)) throw notFound();
  },
  head: ({ params }) => {
    const rollerPage = getRollerSuburbPage(params.suburb);
    if (rollerPage) {
      return {
        meta: [
          { title: rollerPage.title },
          { name: "description", content: rollerPage.description },
          { property: "og:title", content: rollerPage.title },
          { property: "og:description", content: rollerPage.description },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ],
      };
    }
    const suburb = getSuburbBySlug(params.suburb);
    if (!suburb) {
      return {
        meta: [
          { title: "Service area not found | Tiptop Blinds" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const index = getAllSuburbs().findIndex((s) => s.slug === suburb.slug);
    const title = suburb.slug === "clayton"
      ? "Blinds & Curtains Clayton | Showroom at 46–50 Buckland St | Tiptop Blinds"
      : `Blinds & Curtains ${suburb.name} | Tiptop Blinds`;
    const originalDescription = DESCRIPTION_TEMPLATES[index % DESCRIPTION_TEMPLATES.length](suburb.name);
    const description = ["dandenong-north", "bentleigh-east"].includes(suburb.slug)
      ? originalDescription.replaceAll("Clayton", "Melbourne")
      : originalDescription;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      ...(suburb.slug === "clayton" ? {
        scripts: [{ type: "application/ld+json", children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": SHOWROOM_SCHEMA["@graph"].filter((entity) => "telephone" in entity),
        }) }],
      } : {}),
    };
  },
  component: SuburbRoute,
});

// Suburbs known only through roller blind case studies use the roller-focused page.
function SuburbRoute() {
  const { suburb } = Route.useParams();
  const rollerPage = getRollerSuburbPage(suburb);
  return rollerPage ? <RollerSuburbPage page={rollerPage} /> : <SuburbPage />;
}
