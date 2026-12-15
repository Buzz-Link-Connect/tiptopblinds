import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  hasMotorisedRollerBlindsTag,
  isMotorisedRollerBlindsOfferActive,
  MOTORISED_ROLLER_BLINDS_OFFER,
} from "@/data/motorisedRollerBlindsOffer";

const origin = "http://localhost:8080";

test("motorised roller-blinds offer keeps the supplied wording and starts switched off", () => {
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.enabled, false);
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.headline, "Up to 40% off motorised roller blinds");
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.subline, "Book a free in-home measure and quote. Conditions apply — ask us for details.");
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.endDate, null);
  assert.equal(MOTORISED_ROLLER_BLINDS_OFFER.ctaHref, "/contact");
  assert.equal(isMotorisedRollerBlindsOfferActive(), false);
});

test("an enabled offer without an end date stays active and expires after its Melbourne end date", () => {
  const openOffer = { ...MOTORISED_ROLLER_BLINDS_OFFER, enabled: true };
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

test("the disabled offer is absent from product pages and eligible case studies", async () => {
  for (const path of [
    "/products/blinds/roller-blinds",
    "/products/motorisation/motorised-roller-blinds",
    "/projects/case-studies/brighton-6m-motorised-roller-blinds",
  ]) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 200, path);
    assert.doesNotMatch(await response.text(), /Up to 40% off motorised roller blinds/i, path);
  }
});
