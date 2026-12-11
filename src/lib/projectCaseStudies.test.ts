import { test } from "node:test";
import { strict as assert } from "node:assert";
import { caseStudies, findCaseStudy, linkForProduct, relatedCaseStudies } from "@/data/projectCaseStudies";

const sixIds = [
  "marmont-bar-crown",
  "balwyn-north-residence",
  "ravenhall-office",
  "brighton-6m-motorised-roller-blinds",
  "malvern-retrofit-motorised-roller-blinds",
  "caulfield-motorised-blockout-roller-blinds-sheer-curtains",
];

test("all six supplied case studies have complete reusable content", () => {
  assert.equal(caseStudies.length, 6);
  for (const id of sixIds) {
    const project = findCaseStudy(id);
    assert.ok(project, id);
    assert.ok(project.h1 && project.h1.length > project.title.length, `${id} H1`);
    assert.ok(project.audience, `${id} audience`);
    assert.ok(project.summary && project.summary.length > 80, `${id} summary`);
    assert.ok(project.products.length > 0, `${id} products`);
    assert.ok(project.productTags && project.productTags.length > 0, `${id} product tags`);
    assert.ok(project.relatedArticles && project.relatedArticles.length > 0, `${id} articles`);
    assert.ok(project.suitsYouIf && project.suitsYouIf.length >= 3, `${id} suitability`);
    assert.ok(project.costFactors && project.costFactors.length >= 3, `${id} cost factors`);
    assert.ok(project.faqs && project.faqs.length >= 3, `${id} FAQs`);
    assert.ok((project.challenge ?? []).join("").length > 50, `${id} brief`);
    assert.ok((project.sections ?? []).length >= 3, `${id} sections`);
    assert.equal(project.price, undefined, `${id} has no invented price`);
  }
});

test("supplied media keeps each hero first and matches every video to its poster", () => {
  const expectedMediaCounts = new Map([
    ["marmont-bar-crown", 9],
    ["balwyn-north-residence", 4],
    ["malvern-retrofit-motorised-roller-blinds", 4],
    ["brighton-6m-motorised-roller-blinds", 2],
    ["ravenhall-office", 3],
    ["caulfield-motorised-blockout-roller-blinds-sheer-curtains", 2],
  ]);
  for (const id of sixIds) {
    const media = findCaseStudy(id)?.media;
    if (!expectedMediaCounts.has(id)) {
      assert.equal(media, undefined, `${id} has no placeholder media`);
      continue;
    }
    assert.equal(media?.length, expectedMediaCounts.get(id), id);
    assert.notEqual(media?.[0]?.kind, "video", `${id} hero is its first image`);
    for (const video of media?.filter((item) => item.kind === "video") ?? []) {
      assert.ok(video.poster, `${id} video has a poster`);
    }
  }
  const caulfield = findCaseStudy("caulfield-motorised-blockout-roller-blinds-sheer-curtains")?.media;
  assert.equal(caulfield?.[1]?.poster, caulfield?.[0]?.src, "Caulfield video uses its hero as its poster");
  const malvern = findCaseStudy("malvern-retrofit-motorised-roller-blinds")?.media;
  assert.match(malvern?.[0]?.src ?? "", /malvern-retrofit-motorised-roller-blinds-study\.webp$/);
  assert.match(malvern?.[1]?.src ?? "", /malvern-retrofit-motorised-roller-blinds-raising\.mp4$/);
  assert.match(malvern?.[2]?.src ?? "", /malvern-retrofit-motorised-roller-blinds-lowering\.mp4$/);
  assert.match(malvern?.[3]?.src ?? "", /malvern-retrofit-old-chain-controls-removed\.webp$/);
});

test("all new entries have a publication date and existing entries retain supplied dates", () => {
  for (const id of sixIds.slice(3)) assert.equal(findCaseStudy(id)?.datePublished, "2026-12-11");
  assert.equal(findCaseStudy("balwyn-north-residence")?.completedDate, "2024-07");
  assert.equal(findCaseStudy("ravenhall-office")?.completedDate, "2025-05");
  assert.equal(findCaseStudy("caulfield-motorised-blockout-roller-blinds-sheer-curtains")?.completedDate, "2026-03");
});

test("audiences and local hubs drive the intended pathways", () => {
  assert.equal(findCaseStudy("marmont-bar-crown")?.audience, "commercial");
  assert.equal(findCaseStudy("balwyn-north-residence")?.audience, "trade");
  assert.equal(findCaseStudy("ravenhall-office")?.audience, "commercial");
  assert.equal(findCaseStudy("balwyn-north-residence")?.suburbHub, "/service-areas/balwyn");
  assert.equal(findCaseStudy("brighton-6m-motorised-roller-blinds")?.suburbHub, "/service-areas/brighton");
  assert.equal(findCaseStudy("malvern-retrofit-motorised-roller-blinds")?.suburbHub, "/service-areas/malvern");
  assert.equal(findCaseStudy("caulfield-motorised-blockout-roller-blinds-sheer-curtains")?.suburbHub, "/service-areas/caulfield");
});

test("related projects never include the current project and prioritise shared tags", () => {
  for (const project of caseStudies) {
    const related = relatedCaseStudies(project);
    assert.equal(related.length, 3);
    assert.ok(related.every((candidate) => candidate.id !== project.id));
    assert.ok(related.every((candidate) => candidate.productTags?.some((tag) => project.productTags?.includes(tag))));
  }
});

test("Brighton is the first roller blind project", () => {
  assert.equal(caseStudies.find((project) => project.productTags?.includes("motorised-roller-blinds"))?.id, "brighton-6m-motorised-roller-blinds");
});

test("links sunscreen products to the sunscreen page", () => {
  assert.equal(linkForProduct("Black sunscreen mesh"), "/products/blinds/sheer-roller-blinds");
});

test("Marmont keeps the supplied customer and does not invent a price", () => {
  const project = findCaseStudy("marmont-bar-crown");
  assert.equal(project?.client, "Otto Constructions");
  assert.equal(project?.completed, "December 2024");
  assert.equal(project?.completedDate, "2024-12");
  assert.equal(project?.price, undefined);
});
