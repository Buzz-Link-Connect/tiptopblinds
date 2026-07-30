import { createFileRoute } from "@tanstack/react-router";
import Showroom from "@/pages/Showroom";

export const Route = createFileRoute("/showroom")({
  head: () => ({
    meta: [
      { title: "Showroom Clayton | Visit Our Window Furnishing Display | Tip Top Blinds" },
      { name: "description", content: "Behind the front desk at the Tiptop Blinds showroom, an angled S-fold sheer curtain in Zepel" },
      { property: "og:title", content: "Showroom Clayton | Visit Our Window Furnishing Display | Tip Top Blinds" },
      { property: "og:description", content: "Behind the front desk at the Tiptop Blinds showroom, an angled S-fold sheer curtain in Zepel" },
    ],
  }),
  component: Showroom,
});
