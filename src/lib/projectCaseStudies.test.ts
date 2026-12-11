import { test } from "node:test";
import { strict as assert } from "node:assert";
import { caseStudies, findCaseStudy, linkForProduct, relatedCaseStudies } from "@/data/projectCaseStudies";

const caseStudyIds = [
  "marmont-bar-crown",
  "balwyn-north-residence",
  "ravenhall-office",
  "brighton-6m-motorised-roller-blinds",
  "malvern-retrofit-motorised-roller-blinds",
  "caulfield-motorised-blockout-roller-blinds-sheer-curtains",
  "cremorne-office-motorised-double-roller-blinds",
];

test("all seven supplied case studies have complete reusable content", () => {
  assert.equal(caseStudies.length, 7);
  for (const id of caseStudyIds) {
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
    ["cremorne-office-motorised-double-roller-blinds", 6],
  ]);
  for (const id of caseStudyIds) {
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
  const cremorne = findCaseStudy("cremorne-office-motorised-double-roller-blinds")?.media;
  const cremorneFiles = [
    "cremorne-office-sunscreen-roller-blinds-city-skyline-view.webp",
    "cremorne-office-motorised-double-roller-blinds.mp4",
    "cremorne-office-linked-double-roller-blinds-corridor.webp",
    "cremorne-office-blockout-roller-blinds-meeting-room.webp",
    "cremorne-office-charcoal-sunscreen-mesh-close-up.webp",
    "cremorne-office-linked-roller-blinds-corner-headbox.webp",
  ];
  cremorneFiles.forEach((file, index) => assert.match(cremorne?.[index]?.src ?? "", new RegExp(`${file.replaceAll(".", "\\.")}$`)));
  assert.match(cremorne?.[1]?.poster ?? "", /cremorne-office-motorised-double-roller-blinds-poster\.webp$/);
});

test("all new entries have a publication date and existing entries retain supplied dates", () => {
  for (const id of caseStudyIds.slice(3)) assert.equal(findCaseStudy(id)?.datePublished, "2026-12-11");
  assert.equal(findCaseStudy("balwyn-north-residence")?.completedDate, "2024-07");
  assert.equal(findCaseStudy("ravenhall-office")?.completedDate, "2025-05");
  assert.equal(findCaseStudy("caulfield-motorised-blockout-roller-blinds-sheer-curtains")?.completedDate, "2026-03");
  assert.equal(findCaseStudy("cremorne-office-motorised-double-roller-blinds")?.completedDate, "2026-09");
});

test("audiences and local hubs drive the intended pathways", () => {
  assert.equal(findCaseStudy("marmont-bar-crown")?.audience, "commercial");
  assert.equal(findCaseStudy("balwyn-north-residence")?.audience, "trade");
  assert.equal(findCaseStudy("ravenhall-office")?.audience, "commercial");
  assert.equal(findCaseStudy("balwyn-north-residence")?.suburbHub, "/service-areas/balwyn");
  assert.equal(findCaseStudy("brighton-6m-motorised-roller-blinds")?.suburbHub, "/service-areas/brighton");
  assert.equal(findCaseStudy("malvern-retrofit-motorised-roller-blinds")?.suburbHub, "/service-areas/malvern");
  assert.equal(findCaseStudy("caulfield-motorised-blockout-roller-blinds-sheer-curtains")?.suburbHub, "/service-areas/caulfield");
  assert.equal(findCaseStudy("cremorne-office-motorised-double-roller-blinds")?.suburbHub, undefined);
});

test("Cremorne retains the supplied commercial details and client copy", () => {
  const project = findCaseStudy("cremorne-office-motorised-double-roller-blinds");
  assert.equal(project?.type, "Commercial");
  assert.equal(project?.client, "Inscape");
  assert.equal(project?.postcode, "3121");
  assert.deepEqual(project?.fabrics, [
    { use: "Front layer", fabric: "Charcoal sunscreen" },
    { use: "Back layer", fabric: "Charcoal blockout" },
  ]);
  assert.deepEqual(project?.challenge, [
    "Tiptop Blinds installed fully motorised double roller blinds at the new Cremorne offices of Inscape, a specialist in workplace strategy, design and commercial fit-outs. With expansive glazing and spectacular Melbourne skyline views, the workspace required flexible light control without compromising its contemporary aesthetic.",
  ]);
  assert.equal(project?.sections?.[0]?.title, "Double Roller Blinds for Flexible Light Control");
  assert.equal(project?.sections?.[0]?.paragraphs[0], "Charcoal sunscreen roller blinds were installed in front of charcoal blockout blinds, with black brackets and bottom rails complementing the black aluminium window frames. The dark sunscreen mesh preserves exceptional outward visibility while providing daytime privacy and protection from sun, heat and glare. The blockout blinds offer additional sun protection and room darkening for presentations in the meeting spaces.");
  assert.equal(project?.sections?.[1]?.paragraphs[0], "To accommodate the expansive wall-to-wall, floor-to-ceiling glazing, the roller blinds were linked to create a streamlined finish without operating chains between individual blinds.");
  assert.equal(project?.sections?.[2]?.paragraphs[0], "Both layers were fully motorised, allowing staff to adjust the blinds at the touch of a button, combining everyday convenience with a sophisticated, uncluttered commercial aesthetic.");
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
