import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { ROLLER_QUOTE_URL } from "@/lib/rollerQuoteLinks";

export default function RollerQuoteCTA() {
  return <div className="mt-8 border-t border-border pt-6">
    <Button asChild size="lg" className="h-auto min-h-12 max-w-full whitespace-normal text-center">
      <Link to={ROLLER_QUOTE_URL}>Get a roller blinds quote <ArrowRight className="shrink-0" aria-hidden="true" /></Link>
    </Button>
  </div>;
}