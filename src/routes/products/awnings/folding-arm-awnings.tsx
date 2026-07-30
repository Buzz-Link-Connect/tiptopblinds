import { createFileRoute } from "@tanstack/react-router";
import FoldingArmAwningsPage from "@/pages/FoldingArmAwningsPage";

export const Route = createFileRoute("/products/awnings/folding-arm-awnings")({
  component: FoldingArmAwningsPage,
});
