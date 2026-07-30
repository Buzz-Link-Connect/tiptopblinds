import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/pages/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Free Measure & Quote | Tip Top Blinds Melbourne" },
      { name: "description", content: "Contact us for a free measure and quote on blinds, curtains, shutters and awnings in Melbourne." },
      { property: "og:title", content: "Contact Us | Free Measure & Quote | Tip Top Blinds Melbourne" },
      { property: "og:description", content: "Contact us for a free measure and quote on blinds, curtains, shutters and awnings in Melbourne." },
    ],
  }),
  component: Contact,
});
