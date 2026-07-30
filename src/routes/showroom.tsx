import { createFileRoute } from "@tanstack/react-router";
import Showroom from "@/pages/Showroom";

export const Route = createFileRoute("/showroom")({
  component: Showroom,
});
