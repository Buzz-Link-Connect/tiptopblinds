import { createFileRoute } from "@tanstack/react-router";
import EstimatorPage from "@/pages/EstimatorPage";

const TITLE = "Instant Window Furnishing Estimate | Tip Top Blinds Melbourne";
const DESCRIPTION =
  "Get an indicative price for blinds, curtains, shutters and awnings in minutes. Free, no obligation, tailored to your Melbourne home.";

export const Route = createFileRoute("/estimate")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: EstimatorPage,
});
