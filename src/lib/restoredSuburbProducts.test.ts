import { test } from "node:test";
import { strict as assert } from "node:assert";
import { resolveServerRedirect, SUBURB_PRODUCT_REDIRECTS } from "./legacyRedirects";
import { getAllSuburbs } from "../data/serviceAreas";

const restored = [
  "/service-areas/springvale/sheer-curtains",
  "/service-areas/bentleigh/roller-blinds",
  "/service-areas/moorabbin/roller-blinds",
  "/service-areas/burwood-east/vertical-blinds",
  "/service-areas/dandenong/sheer-curtains",
  "/service-areas/springvale/roman-blinds",
  "/service-areas/burwood/venetian-blinds",
];
for (const path of restored) test(`${path} is restored without redirect`, () => assert.equal(resolveServerRedirect(path), undefined));
test("all other known suburb-product redirects retain their destinations", () => {
  let checked = 0;
  for (const suburb of getAllSuburbs()) for (const [product, target] of Object.entries(SUBURB_PRODUCT_REDIRECTS)) {
    const path = `/service-areas/${suburb.slug}/${product}`;
    if (restored.includes(path) || path === "/service-areas/mount-waverley/sheer-curtains") continue;
    assert.equal(resolveServerRedirect(path), target);
    checked++;
  }
  assert.ok(checked > 1000);
});
test("folding arm redirects remain for each restored suburb", () => {
  for (const suburb of ["springvale", "bentleigh", "moorabbin", "burwood-east", "dandenong", "burwood"])
    assert.equal(resolveServerRedirect(`/service-areas/${suburb}/folding-arm-awnings`), "/products/awnings/folding-arm-awnings");
});