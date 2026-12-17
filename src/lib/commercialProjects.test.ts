import { test } from "node:test";
import { strict as assert } from "node:assert";
import { commercialProjects, findCommercialProject } from "../data/commercialProjects";
import { resolveServerRedirect } from "./legacyRedirects";
import { readFileSync } from "node:fs";

test("the eight commercial projects retain their original client details and recovered galleries", () => {
  assert.equal(commercialProjects.length, 8);
  assert.deepEqual(commercialProjects.map(project => project.images.length), [2, 4, 1, 6, 5, 6, 2, 3]);
  assert.equal(findCommercialProject("molesworth-melbourne-project"), undefined);
  assert.equal(findCommercialProject("ferrars-street-montague-square")?.details[1]?.value, "Rothelowman");
  assert.equal(findCommercialProject("la-trobe-university-nursing-school")?.details[1]?.value, "arete Australia");
});

for (const project of commercialProjects) {
  test(`${project.legacySlug} redirects directly to its indexable project page`, () => {
    const destination = `/projects/commercial/${project.slug}`;
    assert.equal(resolveServerRedirect(`/${project.legacySlug}`), destination);
    assert.equal(resolveServerRedirect(destination), undefined);
    const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
    assert.ok(sitemap.includes(`<loc>https://tiptopblinds.com.au${destination}</loc>`));
    for (const image of project.images) assert.match(image, /^\/__l5e\/assets-v1\//);
  });
}
test("the Eynesbury playground photo showing children is not in the gallery", () => {
  const images = findCommercialProject("eynesbury-primary-school")?.images ?? [];
  assert.equal(images.length, 6);
  assert.ok(images.every(image => !image.endsWith("/Eynesbury-PSELC-Window-Furnishings-By-Tiptop-Blinds-Melbourne.webp")));
});
