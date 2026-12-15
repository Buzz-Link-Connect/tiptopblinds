import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  hasMotorisedRollerBlindsTag,
  isMotorisedRollerBlindsOfferActive,
  MOTORISED_ROLLER_BLINDS_OFFER,
} from "@/data/motorisedRollerBlindsOffer";

const origin = "http://localhost:8080";

test("motorised roller-blinds offer is enabled with the supplied wording and Melbourne end date", () => {
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.enabled, true);
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.headline, "Up to 40% off motorised roller blinds");
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.subline, "Book a free in-home measure and quote. Offer ends 31 December 2026. Conditions apply — ask us for details.");
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.endDate, "2026-12-31");
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.ctaHref, "/contact");
  assert.equal(isMotorisedRollerBlindsOfferActive(new Date("2026-12-15T12:00:00+11:00")), true);
  assert.equal(isMotorisedRollerBlindsOfferActive(new Date("2026-12-31T23:59:59+11:00")), true);
  assert.equal(isMotorisedRollerBlindsOfferActive(new Date("2027-01-01T00:00:00+11:00")), false);
});

test("an enabled offer without an end date stays active and expires after its Melbourne end date", () => {
  const openOffer = { ...MOTORISED_ROLLER_BLINDS_OFFER, enabled: true, endDate: null };
  assert.equal(isMotorisedRollerBlindsOfferActive(new Date("2030-01-01T00:00:00Z"), openOffer), true);

  const datedOffer = { ...openOffer, endDate: "2026-12-31" };
  assert.equal(isMotorisedRollerBlindsOfferActive(new Date("2026-12-31T12:00:00+11:00"), datedOffer), true);
  assert.equal(isMotorisedRollerBlindsOfferActive(new Date("2027-01-01T12:00:00+11:00"), datedOffer), false);
});

test("case-study callouts require the exact motorised roller-blinds tag", () => {
  assert.equal(hasMotorisedRollerBlindsTag(["motorised-roller-blinds", "blockout"]), true);
  assert.equal(hasMotorisedRollerBlindsTag(["roller-blinds", "motorised"]), false);
  assert.equal(hasMotorisedRollerBlindsTag(undefined), false);
});

test("the enabled offer appears on both product pages and eligible case studies only", async () => {
  for (const path of [
    "/products/blinds/roller-blinds",
    "/products/motorisation/motorised-roller-blinds",
    "/projects/case-studies/brighton-6m-motorised-roller-blinds",
  ]) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, /Up to 40% off motorised roller blinds/i, path);
    assert.ok(html.includes("Offer ends 31 December 2026."), path);
  }

  const response = await fetch(`${origin}/projects/case-studies/oakleigh-replace-venetian-blinds-with-roller-blind`);
  assert.equal(response.status, 200);
  assert.doesNotMatch(await response.text(), /Up to 40% off motorised roller blinds/i);
});
