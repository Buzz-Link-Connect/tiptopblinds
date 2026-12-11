import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { ROLLER_QUOTE_URL } from "@/lib/rollerQuoteLinks";

interface RollerQuoteCTAProps {
  label?: string;
  className?: string;
  buttonClassName?: string;
}

export default function RollerQuoteCTA({ label = "Get a roller blinds quote", className = "mt-8 border-t border-border pt-6", buttonClassName = "" }: RollerQuoteCTAProps) {
  return <div className={className}>
    <Button asChild size="lg" className={`h-auto min-h-12 max-w-full whitespace-normal text-center ${buttonClassName}`}>
      <Link to={ROLLER_QUOTE_URL}>{label} <ArrowRight className="shrink-0" aria-hidden="true" /></Link>
    </Button>
  </div>;
}