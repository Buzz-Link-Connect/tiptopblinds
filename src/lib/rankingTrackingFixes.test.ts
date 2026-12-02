import { test } from "node:test";
import { strict as assert } from "node:assert";
import { seoTitle } from "./seoTitle";
import { getSuburbBySlug } from "../data/serviceAreas";
import { getSuburbHubContent } from "../data/suburbHubContent";

test("the approved motorised features title is not rewritten into the product keyword", () => {
  const title = "Motorised Roller Blinds Explained: Features & Smart Home Options";
  assert.equal(seoTitle(title), title);
});

test("the blockout product title retains its dedicated keyword and brand in full", () => {
  assert.equal(seoTitle("Blockout Roller Blinds Melbourne | Tiptop Blinds"), "Blockout Roller Blinds Melbourne | Tiptop Blinds");
});

test("the Clayton showroom is in Clayton, not a kilometre away", () => {
  const suburb = getSuburbBySlug("clayton");
  assert.ok(suburb);
  const content = getSuburbHubContent(suburb);
  assert.ok(content.introduction.includes("46–50 Buckland Street, Clayton VIC 3168"));
  assert.doesNotMatch(content.introduction, /km away/);
  const answer = content.faqs[1]?.answer;
  assert.ok(answer);
  assert.ok(answer.includes("right here in Clayton"));
  assert.doesNotMatch(answer, /\d+ km/);
});