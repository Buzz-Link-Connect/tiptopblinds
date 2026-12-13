import { test } from "node:test";
import { strict as assert } from "node:assert";
import { resolveServerRedirect } from "./legacyRedirects";
import { responsivePublicImage } from "./publicImage";

for (const path of ["/custom-blinds-melbourne", "/custom-blinds", "/custom-made-blinds", "/custom-made-blinds-melbourne", "/made-to-measure-blinds-melbourne"]) {
  test(`${path} 301s straight to the blinds hub`, () => assert.equal(resolveServerRedirect(path), "/products/blinds"));
}

test("public JPG photos are served as responsive WebP", () => {
  const img = responsivePublicImage("/images/lightfiltering-melbourne.jpg");
  assert.equal(img.src, "/images/lightfiltering-melbourne-1024w.webp");
  assert.match(img.srcSet ?? "", /640w.*1024w.*1600w/);
});
