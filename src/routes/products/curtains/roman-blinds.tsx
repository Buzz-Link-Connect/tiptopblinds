import { createFileRoute } from "@tanstack/react-router";
import RomanBlindsPage from "@/pages/RomanBlindsPage";

export const Route = createFileRoute("/products/curtains/roman-blinds")({
  component: RomanBlindsPage,
});
