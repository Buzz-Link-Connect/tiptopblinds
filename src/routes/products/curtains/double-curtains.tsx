import { createFileRoute } from "@tanstack/react-router";
import DoubleCurtainsPage from "@/pages/DoubleCurtainsPage";

export const Route = createFileRoute("/products/curtains/double-curtains")({
  head: () => ({
    meta: [
      { title: "Double Curtains Melbourne | Sheer & Blockout | Tip Top" },
      { name: "description", content: "Premium double curtains combining sheer and blockout layers. Custom made and installed across Melbourne." },
      { property: "og:title", content: "Double Curtains Melbourne | Sheer & Blockout | Tip Top" },
      { property: "og:description", content: "Premium double curtains combining sheer and blockout layers. Custom made and installed across Melbourne." },
    ],
  }),
  component: DoubleCurtainsPage,
});
