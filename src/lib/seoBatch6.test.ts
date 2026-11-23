import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolveServerRedirect } from "./legacyRedirects";
import { uniquePageSchemas } from "./schemaParity";

test("the 18 retired folding-arm suburb URLs retain permanent destinations", () => {
  for (const suburb of ["balwyn", "beaumaris", "bentleigh", "brighton", "camberwell", "caulfield", "cheltenham", "glen-waverley", "hampton", "hawthorn", "highett", "kew", "malvern", "mentone", "mordialloc", "mount-eliza", "sandringham", "toorak"]) {
    assert.equal(resolveServerRedirect(`/service-areas/${suburb}/folding-arm-awnings`), "/products/awnings/folding-arm-awnings");
  }
});

test("page-specific Product and LocalBusiness entities occur once", () => {
  const result = uniquePageSchemas([
    { "@type": "LocalBusiness", name: "Default" },
    { "@graph": [{ "@type": "Product", name: "Server product" }, { "@type": "LocalBusiness", name: "Page business" }] },
    { "@type": "Product", name: "Page product" },
  ], []);
  assert.deepEqual(result.map((entity) => [entity["@type"], entity['name']]), [["LocalBusiness", "Page business"], ["Product", "Page product"]]);
});

test("one FAQPage contains exactly the answered questions on the page", () => {
  const result = uniquePageSchemas([
    { "@type": "FAQPage", mainEntity: [{ name: "Not visible" }] },
    { "@type": "FAQPage", mainEntity: [{ name: "Outdated duplicate" }] },
  ], [{ question: "First?", answer: "Existing first answer." }, { question: "Second?", answer: "Existing second answer." }, { question: "First?", answer: "Existing first answer." }, { question: "Unanswered?", answer: "" }]);
  assert.deepEqual(result, [{ "@type": "FAQPage", mainEntity: [
    { "@type": "Question", name: "First?", acceptedAnswer: { "@type": "Answer", text: "Existing first answer." } },
    { "@type": "Question", name: "Second?", acceptedAnswer: { "@type": "Answer", text: "Existing second answer." } },
  ] }]);
});

test("sitemap includes the six audited gaps and excludes private and redirected pages", () => {
  const xml = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  for (const path of ["/showroom", "/projects/glen-iris", "/projects/glen-waverley", "/projects/hawthorn-east", "/blog/folding-arm-awnings-pricing-melbourne", "/blog/how-long-do-custom-blinds-take-in-melbourne"]) {
    assert.ok(urls.includes(`https://tiptopblinds.com.au${path}`), path);
  }
  assert.equal(urls.length, new Set(urls).size);
  for (const url of urls) {
    assert.ok(url);
    const parsed = new URL(url);
    assert.equal(parsed.origin, "https://tiptopblinds.com.au");
    assert.ok(!url.endsWith("/"));
    assert.ok(!["/privacy", "/terms", "/estimate"].includes(parsed.pathname));
    assert.equal(resolveServerRedirect(parsed.pathname), undefined);
  }
});