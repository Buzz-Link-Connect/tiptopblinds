import { test } from "node:test";
import { strict as assert } from "node:assert";
import { isRollerGuide, isRollerProject, ROLLER_QUOTE_URL } from "./rollerQuoteLinks";

test("roller guides link to the existing roller quote form without affecting unrelated guides", () => {
  assert.equal(ROLLER_QUOTE_URL, "/products/blinds/roller-blinds#roller-quote");
  assert.equal(isRollerGuide({ title: "Blockout vs Sunscreen Roller Blinds", slug: "blockout-vs-sunscreen-roller-blinds" }), true);
  assert.equal(isRollerGuide({ title: "Do Motorised Blinds Need Power Points Near Every Window?", slug: "do-motorised-blinds-need-power-points" }), true);
  assert.equal(isRollerGuide({ title: "How Much Do Outdoor Blinds Cost?", slug: "outdoor-blinds-cost-melbourne" }), false);
  assert.equal(isRollerGuide({ title: "Best Curtains for a Nursery", slug: "best-curtains-nursery-kids-room" }), false);
});

test("only projects with roller blind evidence receive the roller quote link", () => {
  assert.equal(isRollerProject("Motorised roller blinds installed above a staircase."), true);
  assert.equal(isRollerProject("Sheer curtains with motorised blockout rollers."), true);
  assert.equal(isRollerProject("Folding arm awnings above the terrace."), false);
});