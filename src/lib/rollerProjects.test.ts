import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { caseStudies, caseStudyProductCategories } from "@/data/projectCaseStudies";
import { getSuburbBySlug } from "@/data/serviceAreas";
import {
  ROLLER_TYPE_PAGES,
  getRollerSuburbPage,
  rollerProjectSuburbs,
  rollerProjects,
  rollerProjectsForPage,
  rollerSuburbPages,
  rollerTypesOf,
} from "@/data/rollerProjects";
import { caseStudyService } from "@/lib/caseStudyService";

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
const ids = (projects: { id: string }[]) => projects.map((project) => project.id);

test("every case study that mentions roller blinds is filed under Roller Blinds", () => {
  for (const project of caseStudies) {
    const installed = JSON.stringify([project.products, project.fabrics]);
    if (/roller/i.test(installed)) assert.ok(caseStudyProductCategories(project).includes("roller-blinds"), project.id);
  }
  assert.equal(rollerProjects.length, 19);
});

test("roller blind type tags use one spelling and match what each case study says", () => {
  for (const project of caseStudies) {
    for (const retired of ["double-roller", "high-window", "recessed-pelmet"]) assert.ok(!project.productTags?.includes(retired), `${project.id} ${retired}`);
  }
  const types = (id: string) => rollerTypesOf(caseStudies.find((project) => project.id === id)!);
  assert.deepEqual(types("caulfield-north-architectural-new-build-roller-blinds"), ["blockout", "sunscreen", "double", "motorised", "chain-operated"]);
  assert.deepEqual(types("caulfield-north-black-motorised-blockout-roller-blinds"), ["blockout", "motorised", "hardwired", "recessed-pelmet"]);
  assert.deepEqual(types("caulfield-double-height-entry-motorised-roller-blind"), ["motorised", "hardwired", "high-window"]);
  assert.deepEqual(types("ashwood-motorised-linen-curtains-blockout-roller-blinds"), ["cassette"]);
  assert.deepEqual(types("highett-motorised-wavefold-sheer-curtains-thomas-archer"), ["blockout"]);
  assert.deepEqual(types("oakleigh-replace-venetian-blinds-with-roller-blind"), ["blockout"]);
  // Motorised curtains or awnings never count as motorised roller blinds.
  for (const id of ["ashwood-motorised-linen-curtains-blockout-roller-blinds", "highett-motorised-wavefold-sheer-curtains-thomas-archer"]) assert.ok(!types(id).includes("motorised"), id);
});

test("type pages list only matching roller blind projects and never show an empty block", () => {
  const double = rollerProjectsForPage(["double"]);
  assert.equal(double.matched, true);
  assert.deepEqual(ids(double.projects), ["cremorne-office-motorised-double-roller-blinds", "caulfield-north-architectural-new-build-roller-blinds"]);
  assert.equal(rollerProjectsForPage(["blockout"]).projects.length, 12);
  assert.equal(rollerProjectsForPage(["sunscreen", "light-filtering"]).projects.length, 7);
  assert.equal(rollerProjectsForPage(["motorised"]).projects.length, 13);
  // No awning or curtain-only project leaks in through a shared tag such as "cassette" or "motorised".
  for (const project of rollerProjectsForPage(["cassette"]).projects) assert.ok(caseStudyProductCategories(project).includes("roller-blinds"), project.id);
  const skylight = rollerProjectsForPage();
  assert.equal(skylight.matched, false);
  assert.deepEqual(ids(skylight.projects), ids(rollerProjects));
});

test("roller suburb pages exist only for suburbs with a real roller blind project and no general suburb page", () => {
  assert.deepEqual(rollerSuburbPages.map((page) => page.slug).sort(), ["balwyn-north", "caulfield-north", "cremorne", "elsternwick", "glen-iris", "ravenhall", "southbank"]);
  for (const page of rollerSuburbPages) {
    assert.equal(getSuburbBySlug(page.slug), undefined, `${page.slug} has no general page`);
    assert.ok(page.projects.length >= 1, page.slug);
    for (const project of page.projects) {
      assert.equal(project.suburb, page.name, project.id);
      assert.equal(project.suburbHub, page.path, `${project.id} links to its suburb page`);
    }
    assert.ok(page.title.length <= 60 && page.title.endsWith("| Tiptop Blinds") && page.title.includes(`Roller Blinds ${page.name}`), page.title);
    assert.ok(page.description.length <= 155, page.description);
    assert.ok(page.faqs.length >= 4 && page.faqs.length <= 5, page.slug);
    for (const faq of page.faqs) assert.ok(faq.q.endsWith("?") && faq.a.length > 0, faq.q);
    const copy = JSON.stringify([page.intro, page.faqs, page.description]);
    assert.doesNotMatch(copy, /\$\d|\bkm\b|minutes? (from|away)|award|\d+\+ (years|happy)/i, `${page.slug} has no prices, distances or claims`);
    assert.doesNotMatch(copy, /\d+[A-Za-z]? [A-Z][a-z]+ (Street|St|Road|Rd|Avenue|Ave|Court|Ct|Drive|Crescent|Parade)\b/, `${page.slug} has no street address`);
  }
  assert.equal(getRollerSuburbPage("clayton"), undefined);
  assert.equal(getRollerSuburbPage("somerton"), undefined, "a curtain-only suburb gets no roller page");
  assert.equal(getRollerSuburbPage("melbourne"), undefined, "the unconfirmed-suburb project gets no page");
});

test("every roller project suburb hub resolves to a page that exists", () => {
  for (const project of rollerProjects) {
    if (!project.suburbHub) continue;
    const slug = project.suburbHub.split("/").pop() ?? "";
    assert.ok(getSuburbBySlug(slug) || getRollerSuburbPage(slug), `${project.id} -> ${project.suburbHub}`);
  }
  assert.equal(rollerProjectSuburbs.length, 16);
  assert.ok(!rollerProjectSuburbs.some((suburb) => suburb.name === "Melbourne"));
});

test("the sitemap and llms.txt list every roller suburb page, and type links exist", () => {
  const sitemap = read("public/sitemap.xml");
  const llms = read("public/llms.txt");
  assert.match(llms, /^## Roller blind projects by suburb$/m);
  for (const page of rollerSuburbPages) {
    assert.ok(sitemap.includes(`<loc>https://tiptopblinds.com.au${page.path}</loc>`), `${page.path} in sitemap`);
    assert.ok(llms.includes(`(${page.path})`), `${page.path} in llms.txt`);
  }
  for (const suburb of rollerProjectSuburbs) for (const project of suburb.projects) assert.ok(llms.includes(`(/projects/case-studies/${project.id})`), project.id);
  for (const type of ROLLER_TYPE_PAGES) assert.ok(sitemap.includes(`<loc>https://tiptopblinds.com.au${type.href}</loc>`), `${type.href} is a published page`);
});

test("each case study's Service entity names the product type and the suburb", () => {
  const service = caseStudyService(caseStudies.find((project) => project.id === "caulfield-north-black-motorised-blockout-roller-blinds")!);
  assert.equal(service["@type"], "Service");
  assert.equal(service.name, "Roller Blinds in Caulfield North");
  assert.ok(service.serviceType.includes("Roller Blinds") && service.serviceType.includes("Motorised Blockout Roller Blinds"));
  assert.deepEqual(service.areaServed, { "@type": "City", name: "Caulfield North", address: { "@type": "PostalAddress", addressLocality: "Caulfield North", postalCode: "3161", addressRegion: "VIC", addressCountry: "AU" } });
  for (const project of caseStudies) {
    const entity = caseStudyService(project);
    assert.equal(entity.areaServed.name, project.suburb, project.id);
    assert.ok(entity.serviceType.length > 0, project.id);
    assert.doesNotMatch(JSON.stringify(entity), /"@type":"Product"/, project.id);
  }
  assert.equal(caseStudyService(caseStudies.find((project) => project.id === "glenroy-auto-canvas-awnings")!).name, "Awnings in Glenroy");
});
