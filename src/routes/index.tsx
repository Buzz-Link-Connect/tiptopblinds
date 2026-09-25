import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";

const TITLE = "Blinds, Curtains & Shutters Melbourne | Tip Top Blinds";
const DESCRIPTION =
  "Melbourne's trusted window furnishings specialist. Custom blinds, curtains, shutters & awnings. Free measure & quote. Showroom in Clayton.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});
