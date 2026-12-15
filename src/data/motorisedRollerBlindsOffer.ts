export interface MotorisedRollerBlindsOfferConfig {
  enabled: boolean;
  headline: string;
  subline: string;
  /** YYYY-MM-DD in Australia/Melbourne; null means no scheduled end date. */
  endDate: string | null;
  ctaLabel: string;
  ctaHref: string;
}

export const MOTORISED_ROLLER_BLINDS_OFFER: MotorisedRollerBlindsOfferConfig = {
  enabled: true,
  headline: "Up to 40% off motorised roller blinds",
  subline: "Book a free in-home measure and quote. Offer ends 31 December 2026. Conditions apply — ask us for details.",
  endDate: "2026-12-31",
  ctaLabel: "Book a free measure & quote",
  ctaHref: "/contact",
};

function melbourneDate(now: Date) {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Melbourne",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function isMotorisedRollerBlindsOfferActive(
  now = new Date(),
  offer: MotorisedRollerBlindsOfferConfig = MOTORISED_ROLLER_BLINDS_OFFER,
) {
  return offer.enabled && (!offer.endDate || melbourneDate(now) <= offer.endDate);
}

export function hasMotorisedRollerBlindsTag(productTags?: readonly string[]) {
  return productTags?.includes("motorised-roller-blinds") ?? false;
}
