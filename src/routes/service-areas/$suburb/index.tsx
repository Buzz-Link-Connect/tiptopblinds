import { createFileRoute } from "@tanstack/react-router";
import SuburbPage from "@/pages/SuburbPage";
import { getSuburbBySlug } from "@/data/serviceAreas";

export const Route = createFileRoute("/service-areas/$suburb/")({
  head: ({ params }) => {
    const suburb = getSuburbBySlug(params.suburb);
    if (!suburb) {
      return {
        meta: [
          { title: "Service area not found | Tip Top Blinds" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `Blinds, Curtains & Awnings Shop ${suburb.name} ${suburb.postcode} | Tip Top Blinds`;
    const description = `Custom blinds, curtains, shutters and awnings for ${suburb.name} ${suburb.postcode} homes. Free measure and quote from Melbourne's window furnishing specialists.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: SuburbPage,
});
