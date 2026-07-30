import { createFileRoute } from "@tanstack/react-router";
import CustomBlindsMelbournePage from "@/pages/CustomBlindsMelbournePage";

export const Route = createFileRoute("/custom-blinds-melbourne")({
  component: CustomBlindsMelbournePage,
});
