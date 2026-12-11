import { test } from "node:test";
import { strict as assert } from "node:assert";
import { caseStudies, findCaseStudy, linkForProduct } from "@/data/projectCaseStudies";

test("every case study lists products and has write-up text", () => {
  for (const c of caseStudies) {
    assert.ok(c.products.length > 0);
    assert.ok((c.story ?? c.solution ?? c.challenge ?? []).join("").length > 50);
  }
});

test("links sunscreen products to the sunscreen page", () => {
  assert.equal(linkForProduct("Black sunscreen mesh"), "/products/blinds/sheer-roller-blinds");
});

test("Marmont shows the supplied customer and December 2024 completion date", () => {
  const project = findCaseStudy("marmont-bar-crown");
  assert.equal(project?.client, "Otto Constructions");
  assert.equal(project?.completed, "December 2024");
  assert.equal(project?.completedDate, "2024-12");
  assert.equal(project?.price, undefined);
});

test("Marmont names the supplied fabric, motor brand and window height", () => {
  const project = findCaseStudy("marmont-bar-crown");
  const products = project?.products.map((product) => product.name) ?? [];
  const details = project?.products.map((product) => product.detail).join(" ") ?? "";
  const sections = project?.sections?.flatMap((section) => section.paragraphs).join(" ") ?? "";
  assert.deepEqual(products, ["Motorised Roller Blinds", "Somfy Motorisation"]);
  assert.match(details, /Textyle’s Jersey Light Filtering fabric in Organic/);
  assert.match(sections, /window heights exceeding 4 metres/);
});
