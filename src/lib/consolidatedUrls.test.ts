import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { consolidatedUrl } from "./consolidatedUrls";
import { resolveServerRedirect } from "./legacyRedirects";

describe("SEO batch 2 permanent destinations", () => {
  const cases = [
    ["/products/blinds/roman-blinds", "/products/curtains/roman-blinds"],
    ["/products/curtains/motorised-curtains", "/products/motorisation/motorised-curtains"],
    ["/products/roof-systems", "/products/outdoor/external-roof-systems"],
    ["/products/awnings/outdoor-blinds", "/products/outdoor"],
    ["/products/blinds/venetian-blinds", "/products/blinds/venetian-blinds-melbourne-guide"],
    ["/blog/plantation-shutters-vs-curtains-a-simple-guide", "/blog/plantation-shutters-vs-curtains"],
  ];
  for (const [from, to] of cases) {
    test(`${from} resolves directly to ${to}`, () => {
      assert.equal(resolveServerRedirect(from), to);
      assert.equal(consolidatedUrl(from), to);
      assert.equal(consolidatedUrl(`${from}?source=test#details`), `${to}?source=test#details`);
      assert.equal(resolveServerRedirect(to), undefined);
    });
  }
  test("existing suburb awning redirects remain unchanged", () => {
    assert.equal(resolveServerRedirect("/service-areas/clayton/folding-arm-awnings"), "/products/awnings/folding-arm-awnings");
  });
});