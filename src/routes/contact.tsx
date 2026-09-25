import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/pages/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Tip Top Blinds Melbourne | Free Measure" },
      { name: "description", content: "Contact us for a free measure and quote on blinds, curtains, shutters and awnings in Melbourne." },
      { property: "og:title", content: "Contact Tip Top Blinds Melbourne | Free Measure" },
      { property: "og:description", content: "Contact us for a free measure and quote on blinds, curtains, shutters and awnings in Melbourne." },
    ],
  }),
  component: Contact,
});
