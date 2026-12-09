import { test } from "node:test";
import { strict as assert } from "node:assert";
import { caseStudies, linkForProduct } from "@/data/projectCaseStudies";

test("every case study lists products and has write-up text", () => {
  for (const c of caseStudies) {
    assert.ok(c.products.length > 0);
    assert.ok((c.story ?? c.solution ?? c.challenge ?? []).join("").length > 50);
  }
});

test("links sunscreen products to the sunscreen page", () => {
  assert.equal(linkForProduct("Black sunscreen mesh"), "/products/blinds/sheer-roller-blinds");
});
