import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import {
  isMotorisedRollerBlindsOfferActive,
  MOTORISED_ROLLER_BLINDS_OFFER,
} from "@/data/motorisedRollerBlindsOffer";

interface MotorisedRollerBlindsOfferProps {
  /** "note" is the discreet in-page line used by the editorial case-study design. */
  variant: "banner" | "callout" | "note";
}

export default function MotorisedRollerBlindsOffer({ variant }: MotorisedRollerBlindsOfferProps) {
  if (!isMotorisedRollerBlindsOfferActive()) return null;

  const offer = MOTORISED_ROLLER_BLINDS_OFFER;
  const isBanner = variant === "banner";

  if (variant === "note") {
    return (
      <aside aria-label="Motorised roller blinds offer" className="border-y border-border py-5 text-center">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{offer.headline}.</span>{" "}
          {offer.subline}{" "}
          <Link to={offer.ctaHref} className="whitespace-nowrap text-foreground underline underline-offset-4">
            {offer.ctaLabel} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Motorised roller blinds offer"
      className={isBanner ? "border-y border-border bg-secondary" : "mb-8 rounded-sm border border-border bg-secondary/40 p-5"}
    >
      <div className={isBanner
        ? "container mx-auto flex flex-col gap-5 px-6 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-8"
        : "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"}
      >
        <div>
          <p className={isBanner ? "text-xl font-light text-foreground" : "text-lg font-medium text-foreground"}>
            {offer.headline}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{offer.subline}</p>
        </div>
        <Button asChild variant={isBanner ? "default" : "outline"} className="h-auto min-h-11 w-full shrink-0 whitespace-normal sm:w-auto">
          <Link to={offer.ctaHref}>
            {offer.ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </aside>
  );
}
