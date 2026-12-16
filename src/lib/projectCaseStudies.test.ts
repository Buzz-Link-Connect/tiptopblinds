import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  caseStudies,
  caseStudyProductCategories,
  caseStudyShowcase,
  deriveProductCategories,
  findCaseStudy,
  linkForProduct,
  relatedCaseStudies,
} from "@/data/projectCaseStudies";
import { clientProjects, learningTopics } from "@/data/learningCentre";
import { caseStudyProductMentions } from "@/lib/productSchema";
import { hasMotorisedRollerBlindsTag } from "@/data/motorisedRollerBlindsOffer";
import { resolveServerRedirect } from "@/lib/legacyRedirects";

const caseStudyIds = [
  "marmont-bar-crown",
  "balwyn-north-residence",
  "ravenhall-office",
  "brighton-6m-motorised-roller-blinds",
  "malvern-retrofit-motorised-roller-blinds",
  "caulfield-motorised-blockout-roller-blinds-sheer-curtains",
  "cremorne-office-motorised-double-roller-blinds",
  "elsternwick-heritage-home-motorised-roller-blinds",
  "hawthorn-roman-blinds-motorised-roller-blinds",
  "mount-waverley-replace-vertical-blinds-with-roller-blind",
  "oakleigh-replace-venetian-blinds-with-roller-blind",
  "caulfield-north-architectural-new-build-roller-blinds",
  "bay-window-blockout-roller-blinds",
  "glen-iris-early-learning-centre-blockout-roller-blinds",
  "caulfield-north-black-motorised-blockout-roller-blinds",
  "caulfield-double-height-entry-motorised-roller-blind",
  "glen-waverley-investment-property-motorised-blockout-roller-blinds",
];
/** Curtain, shutter and awning case studies added on 16 December 2026. */
const furnishingIds = [
  "somerton-two-storey-velvet-curtain-qanstruct",
  "highett-motorised-wavefold-sheer-curtains-thomas-archer",
  "port-melbourne-double-curtains-velvet-voile",
  "ashwood-motorised-linen-curtains-blockout-roller-blinds",
  "mordialloc-chiki-chan-black-timber-plantation-shutters",
  "east-st-kilda-white-plantation-shutters-shaped-windows",
  "prahran-cromwell-black-white-shopfront-awnings",
  "oakleigh-mig-collection-striped-shopfront-awning",
  "kooyong-kumo-motorised-folding-arm-awning",
  "brighton-east-motorised-wire-guided-awnings",
];
const twoSectionIds = ["mount-waverley-replace-vertical-blinds-with-roller-blind", "oakleigh-replace-venetian-blinds-with-roller-blind", "bay-window-blockout-roller-blinds", "glen-iris-early-learning-centre-blockout-roller-blinds", "glen-waverley-investment-property-motorised-blockout-roller-blinds"];
/** The client supplied these as headed sections only, with no separate introduction. */
const sectionsOnlyIds = ["caulfield-north-black-motorised-blockout-roller-blinds", "caulfield-double-height-entry-motorised-roller-blind", "glen-waverley-investment-property-motorised-blockout-roller-blinds"];

test("the first seventeen supplied case studies have complete reusable content", () => {
  assert.equal(caseStudies.length, 29);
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
    if (sectionsOnlyIds.includes(id)) assert.equal(project.challenge, undefined, `${id} has no invented brief`);
    else assert.ok((project.challenge ?? []).join("").length > 50, `${id} brief`);
    assert.ok((project.sections ?? []).length >= (twoSectionIds.includes(id) ? 2 : 3), `${id} sections`);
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
    ["elsternwick-heritage-home-motorised-roller-blinds", 5],
    ["hawthorn-roman-blinds-motorised-roller-blinds", 8],
    ["mount-waverley-replace-vertical-blinds-with-roller-blind", 1],
    ["oakleigh-replace-venetian-blinds-with-roller-blind", 1],
    ["caulfield-north-architectural-new-build-roller-blinds", 4],
    ["bay-window-blockout-roller-blinds", 2],
    ["glen-iris-early-learning-centre-blockout-roller-blinds", 2],
    ["caulfield-north-black-motorised-blockout-roller-blinds", 2],
    ["caulfield-double-height-entry-motorised-roller-blind", 1],
    ["glen-waverley-investment-property-motorised-blockout-roller-blinds", 1],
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
  const elsternwick = findCaseStudy("elsternwick-heritage-home-motorised-roller-blinds")?.media;
  const elsternwickFiles = [
    "elsternwick-motorised-blockout-roller-blinds-living-room.webp",
    "elsternwick-motorised-roller-blinds-lowering.mp4",
    "elsternwick-motorised-roller-blinds-raising.mp4",
    "elsternwick-roller-blinds-dining-room-pool-view.webp",
    "elsternwick-roller-blinds-sliding-door-garden.webp",
  ];
  elsternwickFiles.forEach((file, index) => assert.match(elsternwick?.[index]?.src ?? "", new RegExp(`${file.replaceAll(".", "\\.")}$`)));
  assert.match(elsternwick?.[1]?.poster ?? "", /elsternwick-motorised-roller-blinds-lowering-poster\.webp$/);
  assert.match(elsternwick?.[2]?.poster ?? "", /elsternwick-motorised-roller-blinds-raising-poster\.webp$/);
  const hawthorn = findCaseStudy("hawthorn-roman-blinds-motorised-roller-blinds")?.media;
  const hawthornFiles = [
    "hawthorn-roman-blinds-roller-blinds-dining-room.webp",
    "hawthorn-motorised-roller-blinds-void-lowering.mp4",
    "hawthorn-motorised-roller-blinds-entrance-void-pan.mp4",
    "hawthorn-layered-roman-and-roller-blinds-living-room.webp",
    "hawthorn-motorised-roller-blinds-entrance-void.webp",
    "hawthorn-roman-blind-balmoral-concrete-detail.webp",
    "hawthorn-light-filtering-roller-blind-detail.webp",
    "hawthorn-light-filtering-roller-blinds-hallway.webp",
  ];
  hawthornFiles.forEach((file, index) => assert.match(hawthorn?.[index]?.src ?? "", new RegExp(`${file.replaceAll(".", "\\.")}$`)));
  assert.match(hawthorn?.[1]?.poster ?? "", /hawthorn-motorised-roller-blinds-void-lowering-poster\.webp$/);
  assert.match(hawthorn?.[2]?.poster ?? "", /hawthorn-motorised-roller-blinds-entrance-void-pan-poster\.webp$/);
});

test("all new entries have a publication date and existing entries retain supplied dates", () => {
  for (const id of caseStudyIds.slice(3, 7)) assert.equal(findCaseStudy(id)?.datePublished, "2026-12-11");
  assert.equal(findCaseStudy("elsternwick-heritage-home-motorised-roller-blinds")?.datePublished, "2026-12-12");
  assert.equal(findCaseStudy("hawthorn-roman-blinds-motorised-roller-blinds")?.datePublished, "2026-12-13");
  assert.equal(findCaseStudy("mount-waverley-replace-vertical-blinds-with-roller-blind")?.datePublished, "2026-12-13");
  assert.equal(findCaseStudy("hawthorn-roman-blinds-motorised-roller-blinds")?.completed, undefined);
  assert.equal(findCaseStudy("hawthorn-roman-blinds-motorised-roller-blinds")?.completedDate, undefined);
  assert.equal(findCaseStudy("balwyn-north-residence")?.completedDate, "2024-07");
  assert.equal(findCaseStudy("ravenhall-office")?.completedDate, "2025-05");
  assert.equal(findCaseStudy("caulfield-motorised-blockout-roller-blinds-sheer-curtains")?.completedDate, "2026-03");
  assert.equal(findCaseStudy("cremorne-office-motorised-double-roller-blinds")?.completedDate, "2026-09");
  assert.equal(findCaseStudy("elsternwick-heritage-home-motorised-roller-blinds")?.completedDate, "2025-06");
});

test("audiences and local hubs drive the intended pathways", () => {
  assert.equal(findCaseStudy("marmont-bar-crown")?.audience, "commercial");
  assert.equal(findCaseStudy("balwyn-north-residence")?.audience, "trade");
  assert.equal(findCaseStudy("ravenhall-office")?.audience, "commercial");
  assert.equal(findCaseStudy("balwyn-north-residence")?.suburbHub, "/service-areas/balwyn-north");
  assert.equal(findCaseStudy("brighton-6m-motorised-roller-blinds")?.suburbHub, "/service-areas/brighton");
  assert.equal(findCaseStudy("malvern-retrofit-motorised-roller-blinds")?.suburbHub, "/service-areas/malvern");
  assert.equal(findCaseStudy("caulfield-motorised-blockout-roller-blinds-sheer-curtains")?.suburbHub, "/service-areas/caulfield");
  assert.equal(findCaseStudy("cremorne-office-motorised-double-roller-blinds")?.suburbHub, "/service-areas/cremorne");
  assert.equal(findCaseStudy("elsternwick-heritage-home-motorised-roller-blinds")?.suburbHub, "/service-areas/elsternwick");
  assert.equal(findCaseStudy("hawthorn-roman-blinds-motorised-roller-blinds")?.suburbHub, "/service-areas/hawthorn");
  assert.equal(findCaseStudy("mount-waverley-replace-vertical-blinds-with-roller-blind")?.suburbHub, "/service-areas/mount-waverley");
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

test("Elsternwick retains the supplied details and client copy without a street address", () => {
  const id = "elsternwick-heritage-home-motorised-roller-blinds";
  const project = findCaseStudy(id);
  assert.equal(project?.type, "Residential");
  assert.equal(project?.audience, "homeowner");
  assert.equal(project?.suburb, "Elsternwick");
  assert.equal(project?.postcode, "3185");
  assert.equal(project?.architect, "RIK Building Design and Interiors");
  assert.equal(project?.address, undefined);
  assert.equal(project?.operation, "Hardwired motors");
  assert.equal(project?.highlight, "Drops over 3 metres");
  assert.deepEqual(project?.fabrics, [{ use: "Roller blinds", fabric: "Basford Brands Bond, colour Linen" }]);
  assert.equal(clientProjects.find((entry) => entry.id === id)?.story, project?.summary);
  assert.deepEqual(project?.challenge, [
    "This beautifully renovated Victorian heritage home in Elsternwick features a contemporary north-west-facing extension with expansive glazing overlooking the swimming pool. Tiptop Blinds installed motorised blockout roller blinds to complement the modern architecture while providing essential sun protection.",
  ]);
  assert.deepEqual(project?.sections, [
    {
      title: "Blockout Roller Blinds for Sun Protection",
      paragraphs: ["With impressive drops exceeding 3 metres, the roller blinds provide protection from heat, glare and sun damage to flooring and furnishings. Manufactured in Basford Brands' Bond fabric in the colour Linen, with fabric-wrapped bottom rails, the blinds deliver a refined, minimalist finish."],
    },
    {
      title: "Linked Roller Blinds for Expansive Glazing",
      paragraphs: ["The roller blinds were linked to accommodate the large spans of glazing, creating a streamlined appearance while preserving uninterrupted pool views when fully retracted."],
    },
    {
      title: "Hardwired Motorisation for Everyday Convenience",
      paragraphs: ["The roller blinds are hardwired, eliminating the need to recharge batteries. At the touch of a button, the homeowners can effortlessly adjust their blinds as sunlight moves across the north-west-facing extension throughout the day."],
    },
  ]);
  assert.deepEqual(project?.faqs, [
    {
      q: "Can roller blinds be made for drops over 3 metres?",
      a: "Yes. In this Elsternwick home, Tiptop Blinds installed motorised blockout roller blinds with drops exceeding 3 metres across the north-west-facing extension.",
    },
    {
      q: "Do roller blinds protect floors and furniture from sun damage?",
      a: "Blockout roller blinds help protect flooring and furnishings from sun damage, as well as heat and glare. That protection was a key reason for the blinds across this Elsternwick home's north-west-facing glazing.",
    },
    {
      q: "Why choose hardwired motors over battery motors?",
      a: "Hardwired motors never need their batteries recharged. The blinds in this Elsternwick home are hardwired, so the homeowners simply adjust them at the touch of a button as the sun moves across the extension through the day.",
    },
    {
      q: "Can modern roller blinds suit a Victorian home?",
      a: "Yes. In this renovated Victorian heritage home in Elsternwick, minimalist blockout roller blinds with fabric-wrapped bottom rails complement the contemporary extension designed by RIK Building Design and Interiors.",
    },
  ]);
});

test("Hawthorn retains the supplied details and exact client copy without a street address", () => {
  const id = "hawthorn-roman-blinds-motorised-roller-blinds";
  const project = findCaseStudy(id);
  assert.equal(project?.type, "Residential");
  assert.equal(project?.audience, "homeowner");
  assert.equal(project?.suburb, "Hawthorn");
  assert.equal(project?.postcode, "3122");
  assert.equal(project?.architect, "Paul Pianezze Architects");
  assert.equal(project?.address, undefined);
  assert.equal(project?.operation, "Hardwired motors in the entrance void");
  assert.equal(project?.highlight, "Roman blinds layered over roller blinds");
  assert.deepEqual(project?.fabrics, [
    { use: "Roman blinds", fabric: "Textyle Balmoral Blockout, colour Concrete" },
    { use: "Roller blinds", fabric: "Textyle Balmoral Light Filtering, colour White" },
  ]);
  assert.deepEqual(project?.relatedProjectLinks, [{ title: "Hawthorn East Project", href: "/projects/hawthorn-east" }]);
  assert.equal(clientProjects.find((entry) => entry.id === id)?.story, project?.summary);
  assert.deepEqual(project?.challenge, [
    "In this stunning architectural home designed by Paul Pianezze Architects, Tiptop Blinds installed a combination of motorised light filtering roller blinds and Roman blinds, providing flexible light control, privacy and sun protection while complementing the home's sophisticated interiors.",
  ]);
  assert.deepEqual(project?.sections, [
    {
      title: "Motorised Roller Blinds for High Windows",
      paragraphs: ["Hardwired motorised roller blinds in Textyle Balmoral Light Filtering White were installed in the hard-to-reach windows of the void above the front entrance. The translucent fabric gently filters natural light and provides a degree of night-time privacy, although shadows and silhouettes may still be visible. Motorisation allows effortless operation at the touch of a button."],
    },
    {
      title: "Combining Roman Blinds and Roller Blinds",
      paragraphs: ["Custom-made Roman blinds in Textyle Balmoral Blockout, colour Concrete, were installed in front of the roller blinds throughout the living, dining and meals areas. The structured horizontal folds of the Roman blinds add softness and architectural interest, beautifully complementing the home's refined interiors."],
    },
    {
      title: "Layered Window Furnishings for Everyday Comfort",
      paragraphs: ["The combination of Roman blinds and roller blinds provides greater flexibility throughout the day. The roller blinds offer daytime sun protection while the Roman blinds can remain raised, ready to be lowered when additional privacy or room darkening is required."],
    },
  ]);
  assert.deepEqual(project?.faqs, [
    {
      q: "Can Roman blinds and roller blinds be used together?",
      a: "Yes. In this Hawthorn home, custom Roman blinds in Textyle Balmoral Blockout, colour Concrete, sit in front of roller blinds through the living, dining and meals areas. The roller blinds give daytime sun protection, while the Roman blinds stay raised until extra privacy or room darkening is needed.",
    },
    {
      q: "Do light-filtering roller blinds give privacy at night?",
      a: "They give a degree of night-time privacy, but shadows and silhouettes may still be visible. In this Hawthorn home, the Roman blinds in front of the roller blinds can be lowered when more privacy or room darkening is needed.",
    },
    {
      q: "How do you cover high windows above an entrance?",
      a: "Motorised roller blinds are a practical answer. In this Hawthorn home, hardwired motorised roller blinds were installed on the hard-to-reach windows in the void above the front entrance, so they operate at the touch of a button.",
    },
  ]);
});

test("Mount Waverley retains the exact client copy and reuses its after photo in the comparison", () => {
  const id = "mount-waverley-replace-vertical-blinds-with-roller-blind";
  const project = findCaseStudy(id);
  assert.equal(project?.type, "Residential");
  assert.equal(project?.audience, "homeowner");
  assert.equal(project?.suburb, "Mount Waverley");
  assert.equal(project?.postcode, "3149");
  assert.equal(project?.completed, "August 2026");
  assert.equal(project?.completedDate, "2026-08");
  assert.equal(project?.operation, "Chain operated");
  assert.equal(project?.highlight, "One blind across the whole doorway");
  assert.deepEqual(project?.fabrics, [{ use: "Roller blind", fabric: "Shaw Vibe Blockout, colour Ice" }]);
  assert.equal(clientProjects.find((entry) => entry.id === id)?.story, project?.summary);
  assert.equal(project?.beforeAfter?.after.src, project?.media?.[0]?.src);
  assert.match(project?.beforeAfter?.before.src ?? "", /mount-waverley-vertical-blinds-before\.webp$/);
  assert.deepEqual(project?.challenge, [
    "This residential project demonstrates how simply updating existing window furnishings can transform the look and feel of a room.",
  ]);
  assert.deepEqual(project?.sections, [
    {
      title: "From Vertical Blinds to Contemporary Roller Blinds",
      paragraphs: ["Tiptop Blinds replaced the existing vertical blinds with a single, custom-made blockout roller blind spanning the entire doorway. The new roller blind creates a clean, minimalist finish without the visual clutter of individual vertical slats."],
    },
    {
      title: "A Simple and Affordable Upgrade",
      paragraphs: ["Manufactured in Shaw Vibe Blockout, colour Ice, the roller blind complements the neutral interiors while providing sun protection, room darkening and night-time privacy. Chain operation makes this a practical and affordable window furnishing solution."],
    },
  ]);
  assert.deepEqual(project?.faqs, [
    {
      q: "Should I replace vertical blinds with roller blinds?",
      a: "Replacing vertical blinds with a roller blind gives a cleaner, more minimalist look without the visual clutter of individual slats. In this Mount Waverley home, a single custom-made blockout roller blind now spans the entire doorway.",
    },
    {
      q: "Can one roller blind cover a whole doorway?",
      a: "Yes. In this Mount Waverley project, Tiptop Blinds made a single blockout roller blind to span the entire doorway, replacing the old vertical blinds.",
    },
    {
      q: "Are chain-operated roller blinds a good budget option?",
      a: "Chain operation makes a roller blind a practical and affordable choice. The Shaw Vibe Blockout blind in this Mount Waverley home is chain-operated and still provides sun protection, room darkening and night-time privacy.",
    },
  ]);
});

test("related projects never include the current project and prioritise shared tags", () => {
  for (const project of caseStudies) {
    const related = relatedCaseStudies(project);
    assert.equal(related.length, 3);
    assert.ok(related.every((candidate) => candidate.id !== project.id));
    // Shared tags come first; suburb and type fill the gaps for product types with few projects.
    const sharesTag = (candidate: (typeof caseStudies)[number]) => candidate.productTags?.some((tag) => project.productTags?.includes(tag)) ?? false;
    const available = caseStudies.filter((candidate) => candidate.id !== project.id && sharesTag(candidate)).length;
    assert.equal(related.filter(sharesTag).length, Math.min(3, available), project.id);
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

test("Oakleigh keeps the supplied client copy, before-and-after images and invents no dates", () => {
  const project = findCaseStudy("oakleigh-replace-venetian-blinds-with-roller-blind");
  assert.equal(project?.sections?.map((s) => s.title).join("|"), "From Venetian Blinds to Contemporary Roller Blinds|Improved Room Darkening and Privacy");
  assert.equal(project?.challenge?.[0], "This residential project demonstrates how replacing dated window furnishings can instantly refresh a bedroom while improving light control and privacy.");
  assert.equal(project?.completed, undefined);
  assert.equal(project?.operation, undefined);
  assert.equal(project?.suburbHub, "/service-areas/oakleigh");
  assert.match(project?.beforeAfter?.before.src ?? "", /oakleigh-venetian-blinds-before\.webp$/);
  assert.equal(project?.beforeAfter?.after.src, project?.media?.[0]?.src);
});

test("the two before-and-after projects recommend each other first", () => {
  const mw = findCaseStudy("mount-waverley-replace-vertical-blinds-with-roller-blind")!;
  const ok = findCaseStudy("oakleigh-replace-venetian-blinds-with-roller-blind")!;
  assert.equal(relatedCaseStudies(mw)[0]?.id, ok.id);
  assert.equal(relatedCaseStudies(ok)[0]?.id, mw.id);
});

test("showcase defaults to recent and every supplied case study has its requested placement", () => {
  assert.equal(caseStudyShowcase({}), "recent");
  const featured = [
    "marmont-bar-crown",
    "balwyn-north-residence",
    "ravenhall-office",
    "brighton-6m-motorised-roller-blinds",
    "caulfield-motorised-blockout-roller-blinds-sheer-curtains",
    "cremorne-office-motorised-double-roller-blinds",
    "elsternwick-heritage-home-motorised-roller-blinds",
    "hawthorn-roman-blinds-motorised-roller-blinds",
    "caulfield-north-architectural-new-build-roller-blinds",
    "caulfield-north-black-motorised-blockout-roller-blinds",
    "caulfield-double-height-entry-motorised-roller-blind",
    "glen-iris-retractable-louvre-roof-thomas-archer",
  ];
  const recent = [
    "malvern-retrofit-motorised-roller-blinds",
    "mount-waverley-replace-vertical-blinds-with-roller-blind",
    "oakleigh-replace-venetian-blinds-with-roller-blind",
    "bay-window-blockout-roller-blinds",
    "glen-iris-early-learning-centre-blockout-roller-blinds",
    "glen-waverley-investment-property-motorised-blockout-roller-blinds",
    ...furnishingIds,
    "glenroy-auto-canvas-awnings",
  ];
  assert.deepEqual(new Set(caseStudies.filter((project) => caseStudyShowcase(project) === "featured").map((project) => project.id)), new Set(featured));
  assert.deepEqual(new Set(caseStudies.filter((project) => caseStudyShowcase(project) === "recent").map((project) => project.id)), new Set(recent));
});

test("product categories derive from product names and explicit categories take precedence", () => {
  assert.deepEqual(deriveProductCategories([
    "Motorised Roller Blinds",
    "Sheer Curtains",
    "Roman Blinds",
    "Plantation Shutters",
    "Folding Arm Awning",
    "Alfresco Zipscreens",
    "Somfy Motorisation",
  ]), ["roller-blinds", "curtains", "roman-blinds", "plantation-shutters", "awnings", "zipscreens"]);
  assert.deepEqual(caseStudyProductCategories({
    products: [{ name: "Blockout Roller Blind" }, { name: "S-fold Sheers" }],
  }), ["roller-blinds", "curtains"]);
  assert.deepEqual(findCaseStudy("hawthorn-roman-blinds-motorised-roller-blinds")?.productCategories, ["roman-blinds", "roller-blinds"]);
  assert.deepEqual(findCaseStudy("caulfield-motorised-blockout-roller-blinds-sheer-curtains")?.productCategories, ["roller-blinds", "curtains"]);
});

test("case-study materials use Thing mentions rather than Product snippets", () => {
  assert.deepEqual(caseStudyProductMentions([{
    name: "Blockout Roller Blind",
    detail: "Shaw Vibe Blockout in Pure, fitted within the window reveal",
  }]), [{
    "@type": "Thing",
    name: "Blockout Roller Blind",
    description: "Shaw Vibe Blockout in Pure, fitted within the window reveal",
  }]);

  for (const project of caseStudies) {
    const mentions = caseStudyProductMentions(project.products);
    assert.equal(mentions.length, project.products.length, project.id);
    assert.ok(mentions.every((mention) => mention["@type"] === "Thing"), project.id);
  }
});

const december2026Ids = caseStudyIds.slice(11);

test("the offer callout tag is on the four new motorised roller blind pages only", () => {
  for (const id of [
    "caulfield-north-architectural-new-build-roller-blinds",
    "caulfield-north-black-motorised-blockout-roller-blinds",
    "caulfield-double-height-entry-motorised-roller-blind",
    "glen-waverley-investment-property-motorised-blockout-roller-blinds",
  ]) {
    const tags = findCaseStudy(id)?.productTags;
    assert.equal(hasMotorisedRollerBlindsTag(tags), true, id);
    assert.ok(tags?.includes("motorised"), `${id} keeps motorised`);
  }
  for (const id of [...furnishingIds, "glen-iris-retractable-louvre-roof-thomas-archer", "glenroy-auto-canvas-awnings"]) assert.equal(hasMotorisedRollerBlindsTag(findCaseStudy(id)?.productTags), false, id);
});

test("curtain, shutter and awning products link to their existing pages", () => {
  assert.equal(linkForProduct("Wavefold Velvet Curtain"), "/products/curtains");
  assert.equal(linkForProduct("Motorised Wavefold Sheer Curtains"), "/products/curtains/sheer-curtains");
  assert.equal(linkForProduct("Motorised Double Curtains"), "/products/curtains/double-curtains");
  assert.equal(linkForProduct("White Timber Plantation Shutters"), "/products/shutters");
  assert.equal(linkForProduct("Fixed Shopfront Awnings"), "/products/awnings");
  assert.equal(linkForProduct("KUMO Motorised Folding Arm Awning"), "/products/awnings/folding-arm-awnings");
  assert.equal(linkForProduct("Motorised Wire Guided Awnings"), "/products/awnings");
  assert.equal(linkForProduct("Motorised blockout roller blinds"), "/products/blinds/blockout-blinds");
  for (const id of furnishingIds) {
    for (const product of findCaseStudy(id)?.products ?? []) {
      if (/curtain|shutter|awning/i.test(product.name)) assert.equal(product.href, linkForProduct(product.name), `${id} ${product.name}`);
    }
  }
});

test("the ten curtain, shutter and awning case studies keep supplied facts and invent no prices or addresses", () => {
  assert.equal(furnishingIds.length, 10);
  const categories: Record<string, string[]> = {
    "somerton-two-storey-velvet-curtain-qanstruct": ["curtains"],
    "highett-motorised-wavefold-sheer-curtains-thomas-archer": ["curtains", "roller-blinds"],
    "port-melbourne-double-curtains-velvet-voile": ["curtains"],
    "ashwood-motorised-linen-curtains-blockout-roller-blinds": ["curtains", "roller-blinds"],
    "mordialloc-chiki-chan-black-timber-plantation-shutters": ["plantation-shutters"],
    "east-st-kilda-white-plantation-shutters-shaped-windows": ["plantation-shutters"],
    "prahran-cromwell-black-white-shopfront-awnings": ["awnings"],
    "oakleigh-mig-collection-striped-shopfront-awning": ["awnings"],
    "kooyong-kumo-motorised-folding-arm-awning": ["awnings"],
    "brighton-east-motorised-wire-guided-awnings": ["awnings"],
  };
  const hubs: Record<string, string> = {
    "highett-motorised-wavefold-sheer-curtains-thomas-archer": "/service-areas/highett",
    "ashwood-motorised-linen-curtains-blockout-roller-blinds": "/service-areas/ashwood",
    "mordialloc-chiki-chan-black-timber-plantation-shutters": "/service-areas/mordialloc",
    "oakleigh-mig-collection-striped-shopfront-awning": "/service-areas/oakleigh",
  };
  const mediaCounts = [3, 4, 4, 1, 3, 1, 3, 2, 3, 3];
  const learningSlugs = new Set(learningTopics.flatMap((topic) => topic.articles.map((article) => article.slug)));
  furnishingIds.forEach((id, index) => {
    const project = findCaseStudy(id)!;
    assert.ok(project, id);
    assert.equal(caseStudyShowcase(project), "recent", id);
    assert.deepEqual(caseStudyProductCategories(project), categories[id], id);
    assert.equal(project.datePublished, "2026-12-16", id);
    assert.ok(project.h1 && project.h1.length > 0, id);
    assert.ok(project.seoTitle && project.seoTitle.length <= 60 && project.seoTitle.endsWith("| Tiptop Blinds"), `${id} title`);
    assert.ok(project.seoDescription && project.seoDescription.length <= 155, `${id} description`);
    assert.equal(project.suitsYouIf?.length, 3, id);
    assert.equal(project.costFactors?.length, 4, id);
    assert.equal(project.faqs?.length, 3, id);
    assert.equal(project.address, undefined, id);
    assert.equal(project.price, undefined, id);
    assert.equal(project.challenge, undefined, `${id} has no invented brief`);
    assert.equal(project.suburbHub, hubs[id], `${id} suburb page`);
    assert.equal(clientProjects.find((entry) => entry.id === id)?.story, project.summary, id);
    assert.ok(project.products.every((product) => product.href), `${id} product links`);
    assert.ok(project.relatedArticles && project.relatedArticles.length > 0, `${id} articles`);
    // The page only shows guides listed in the Learning Centre.
    for (const slug of project.relatedArticles) assert.ok(learningSlugs.has(slug), `${id} guide ${slug}`);
    assert.equal(project.media?.length, mediaCounts[index], `${id} media`);
    assert.notEqual(project.media?.[0]?.kind, "video", `${id} hero is an image`);
    for (const video of project.media?.filter((item) => item.kind === "video") ?? []) assert.ok(video.poster, `${id} poster`);
    // Businesses are named by suburb only: no street numbers in any published copy.
    assert.doesNotMatch(JSON.stringify(project), /\b\d{1,4}[A-Za-z]? [A-Z][a-z]+ (Street|St|Road|Rd|Avenue|Ave|Drive|Lane|Parade|Highway)\b/, `${id} street address`);
  });
  assert.equal(findCaseStudy("mordialloc-chiki-chan-black-timber-plantation-shutters")?.type, "Hospitality");
  assert.equal(findCaseStudy("mordialloc-chiki-chan-black-timber-plantation-shutters")?.completedDate, "2024-11");
  assert.equal(findCaseStudy("kooyong-kumo-motorised-folding-arm-awning")?.completedDate, "2026-11");
  assert.equal(findCaseStudy("somerton-two-storey-velvet-curtain-qanstruct")?.completedDate, "2026-12");
  assert.equal(findCaseStudy("highett-motorised-wavefold-sheer-curtains-thomas-archer")?.builder, "Thomas Archer Homes");
  for (const id of ["port-melbourne-double-curtains-velvet-voile", "ashwood-motorised-linen-curtains-blockout-roller-blinds", "east-st-kilda-white-plantation-shutters-shaped-windows", "prahran-cromwell-black-white-shopfront-awnings", "oakleigh-mig-collection-striped-shopfront-awning", "brighton-east-motorised-wire-guided-awnings"]) assert.equal(findCaseStudy(id)?.completed, undefined, id);
});

test("the ten new case studies keep the client's section headings and wording", () => {
  const titles = (id: string) => findCaseStudy(id)?.sections?.map((section) => section.title);
  assert.deepEqual(titles("somerton-two-storey-velvet-curtain-qanstruct"), ["A Statement Curtain Behind the Staircase", "Engineered for the Weight of Velvet"]);
  assert.deepEqual(titles("highett-motorised-wavefold-sheer-curtains-thomas-archer"), ["Statement Sheer Curtains", "Practical Bedroom Blockout Solutions"]);
  assert.deepEqual(titles("port-melbourne-double-curtains-velvet-voile"), ["Sheers for Daytime Privacy", "Velvet Drapes for a Rich, Moody Night-Time Feel"]);
  assert.deepEqual(titles("ashwood-motorised-linen-curtains-blockout-roller-blinds"), ["Linen Sheers Throughout", "Blockout for the Children's Rooms", "Curved Double Curtains in the Master Bedroom"]);
  assert.deepEqual(titles("mordialloc-chiki-chan-black-timber-plantation-shutters"), ["The Brief", "Black Timber Plantation Shutters", "Setting the Mood", "The Result"]);
  assert.deepEqual(titles("east-st-kilda-white-plantation-shutters-shaped-windows"), ["The Brief", "Privacy at the Front Door", "Custom Shutters for Shaped Windows", "The Result"]);
  assert.deepEqual(titles("prahran-cromwell-black-white-shopfront-awnings"), ["The Brief", "Timeless Black and White Stripes", "Style Meets Functionality", "The Result"]);
  assert.deepEqual(titles("oakleigh-mig-collection-striped-shopfront-awning"), ["A Distinctive Retail Façade"]);
  assert.deepEqual(titles("kooyong-kumo-motorised-folding-arm-awning"), ["A Stylish, Shaded Outdoor Room", "Full Cassette Protection"]);
  assert.deepEqual(titles("brighton-east-motorised-wire-guided-awnings"), ["Minimal Hardware, Maximum Shade", "An Alternative to Zipscreens"]);
  assert.equal(findCaseStudy("somerton-two-storey-velvet-curtain-qanstruct")?.sections?.[1]?.paragraphs[0], "Measuring an impressive 4.5m wide with a 6m drop, the curtain was installed on a specialised heavy-duty track to accommodate the substantial weight of the velvet, creating a striking architectural feature.");
  assert.equal(findCaseStudy("prahran-cromwell-black-white-shopfront-awnings")?.sections?.[3]?.paragraphs[0], "A striking shopfront with real street appeal. The classic striped awnings work beautifully against the dark façade and distinctive Cromwell signage.");
});

test("the Qanstruct and Oakleigh projects link to each other", () => {
  const href = (id: string) => `/projects/case-studies/${id}`;
  assert.deepEqual(findCaseStudy("ravenhall-office")?.relatedProjectLinks, [{ title: "Two-Storey Velvet Curtain, Somerton", href: href("somerton-two-storey-velvet-curtain-qanstruct") }]);
  assert.deepEqual(findCaseStudy("somerton-two-storey-velvet-curtain-qanstruct")?.relatedProjectLinks, [{ title: "Commercial Office, Ravenhall", href: href("ravenhall-office") }]);
  assert.deepEqual(findCaseStudy("oakleigh-replace-venetian-blinds-with-roller-blind")?.relatedProjectLinks, [{ title: "Striped Shopfront Awning, Oakleigh", href: href("oakleigh-mig-collection-striped-shopfront-awning") }]);
  assert.deepEqual(findCaseStudy("oakleigh-mig-collection-striped-shopfront-awning")?.relatedProjectLinks, [{ title: "Venetian Blinds to Roller Blind, Oakleigh", href: href("oakleigh-replace-venetian-blinds-with-roller-blind") }]);
});

test("the six December 2026 case studies keep search copy within limits and invent no prices, dates or addresses", () => {
  assert.equal(december2026Ids.length, 6);
  for (const id of december2026Ids) {
    const project = findCaseStudy(id)!;
    assert.equal(project.datePublished, "2026-12-16", id);
    assert.ok(project.seoTitle && project.seoTitle.length <= 60 && project.seoTitle.endsWith("| Tiptop Blinds"), `${id} title`);
    assert.ok(project.seoDescription && project.seoDescription.length <= 155, `${id} description`);
    assert.equal(project.suitsYouIf?.length, 3, id);
    assert.equal(project.costFactors?.length, 4, id);
    assert.equal(project.faqs?.length, 3, id);
    assert.equal(project.address, undefined, id);
    assert.equal(project.price, undefined, id);
    assert.equal(clientProjects.find((entry) => entry.id === id)?.story, project.summary, id);
    assert.ok(project.products.every((product) => product.href), `${id} product links`);
  }
  const bay = findCaseStudy("bay-window-blockout-roller-blinds");
  assert.equal(bay?.suburb, "Melbourne");
  assert.equal(bay?.postcode, undefined);
  assert.equal(bay?.suburbHub, undefined);
  assert.equal(findCaseStudy("caulfield-north-architectural-new-build-roller-blinds")?.suburbHub, "/service-areas/caulfield-north");
  assert.equal(findCaseStudy("glen-iris-early-learning-centre-blockout-roller-blinds")?.suburbHub, "/service-areas/glen-iris");
  assert.equal(findCaseStudy("caulfield-double-height-entry-motorised-roller-blind")?.suburbHub, "/service-areas/caulfield");
  assert.equal(findCaseStudy("glen-waverley-investment-property-motorised-blockout-roller-blinds")?.suburbHub, "/service-areas/glen-waverley");
  assert.equal(findCaseStudy("caulfield-north-architectural-new-build-roller-blinds")?.completedDate, "2026-04");
  assert.equal(findCaseStudy("glen-iris-early-learning-centre-blockout-roller-blinds")?.completedDate, "2026-01");
  for (const id of ["bay-window-blockout-roller-blinds", "caulfield-north-black-motorised-blockout-roller-blinds", "caulfield-double-height-entry-motorised-roller-blind", "glen-waverley-investment-property-motorised-blockout-roller-blinds"]) assert.equal(findCaseStudy(id)?.completed, undefined, id);
});

test("the December 2026 case studies keep the client's section headings in order", () => {
  const titles = (id: string) => findCaseStudy(id)?.sections?.map((section) => section.title);
  assert.deepEqual(titles("caulfield-north-architectural-new-build-roller-blinds"), ["Double Roller Blinds with Refined Finishing Details", "Combining Motorised Roller Blinds and Sheer Curtains", "Collaboration from the Construction Stage"]);
  assert.deepEqual(titles("bay-window-blockout-roller-blinds"), ["Precision Measuring and Installation", "Practical Light and Privacy Control"]);
  assert.deepEqual(titles("glen-iris-early-learning-centre-blockout-roller-blinds"), ["Light Control for Learning and Rest", "Practical and Contemporary Finishes"]);
  assert.deepEqual(titles("caulfield-north-black-motorised-blockout-roller-blinds"), ["The Brief", "A Perfect Colour Match", "Motorised Blinds with Concealed Hardware", "Privacy, Room Darkening and Sun Protection", "The Result"]);
  assert.deepEqual(titles("caulfield-double-height-entry-motorised-roller-blind"), ["The Brief", "Retrofitting Hardwired Motorisation", "Complementing the Architecture", "A Challenging Installation", "The Result"]);
  assert.deepEqual(titles("glen-waverley-investment-property-motorised-blockout-roller-blinds"), ["Meeting Rental Requirements", "Hassle-Free for Landlord and Tenants"]);
  assert.equal(findCaseStudy("glen-iris-early-learning-centre-blockout-roller-blinds")?.sections?.[1]?.paragraphs[0], "Manufactured in Shaw Vibe Blockout, colour Orient, the dark roller blinds complement the black window frames, creating a clean, cohesive finish. The durable, easy-to-maintain fabric is a practical choice for a busy early learning environment.");
  assert.equal(findCaseStudy("glen-waverley-investment-property-motorised-blockout-roller-blinds")?.sections?.[1]?.paragraphs[0], "A practical, hassle-free solution for both landlord and tenants, the blinds in Shaw Vibe Ice complement the contemporary interiors while providing effortless light and privacy control at the touch of a button.");
});

test("the two Teal Architects homes link to each other", () => {
  const renovation = "caulfield-motorised-blockout-roller-blinds-sheer-curtains";
  assert.deepEqual(findCaseStudy("caulfield-north-architectural-new-build-roller-blinds")?.relatedProjectLinks, [{ title: "Teal Architects Renovation, Caulfield", href: `/projects/case-studies/${renovation}` }]);
  assert.deepEqual(findCaseStudy(renovation)?.relatedProjectLinks, [{ title: "Architectural New Build, Caulfield North", href: "/projects/case-studies/caulfield-north-architectural-new-build-roller-blinds" }]);
});

test("the Thomas Archer project is corrected to Highett and its old URL permanently redirects", () => {
  const oldId = "doncaster-motorised-wavefold-sheer-curtains-thomas-archer";
  const id = "highett-motorised-wavefold-sheer-curtains-thomas-archer";
  const oldPath = `/projects/case-studies/${oldId}`;
  const newPath = `/projects/case-studies/${id}`;
  const project = findCaseStudy(id);
  assert.equal(resolveServerRedirect(oldPath), newPath);
  assert.equal(resolveServerRedirect(newPath), undefined);
  assert.equal(findCaseStudy(oldId), undefined);
  assert.equal(project?.suburb, "Highett");
  assert.equal(project?.postcode, "3190");
  assert.equal(project?.title, "Motorised Wavefold Sheers, Highett");
  assert.equal(project?.h1, "Motorised Wavefold Sheer Curtains — Highett");
  assert.equal(project?.suburbHub, "/service-areas/highett");
  assert.doesNotMatch(JSON.stringify(project), /doncaster/i);
  assert.equal(project?.media?.length, 4);
  assert.ok(project.media.every((item) => item.src.includes("/highett-") && item.alt.includes("Highett")));
});

test("the Glen Iris louvre roof and Glenroy canvas awnings keep the supplied facts", () => {
  const ids = ["glen-iris-retractable-louvre-roof-thomas-archer", "glenroy-auto-canvas-awnings"];
  const mediaCounts = [8, 2];
  const learningSlugs = new Set(learningTopics.flatMap((topic) => topic.articles.map((article) => article.slug)));
  ids.forEach((id, index) => {
    const project = findCaseStudy(id)!;
    assert.equal(project.datePublished, "2026-12-16", id);
    assert.ok(project.seoTitle && project.seoTitle.length <= 60 && project.seoTitle.endsWith("| Tiptop Blinds"), `${id} title`);
    assert.ok(project.seoDescription && project.seoDescription.length <= 155, `${id} description`);
    assert.equal(project.suitsYouIf?.length, 3, id);
    assert.equal(project.costFactors?.length, 4, id);
    assert.equal(project.faqs?.length, 3, id);
    assert.equal(project.address, undefined, id);
    assert.equal(project.price, undefined, id);
    assert.equal(project.challenge, undefined, `${id} has no invented brief`);
    assert.equal(project.suburbHub, undefined, `${id} has no service-area page`);
    assert.equal(clientProjects.find((entry) => entry.id === id)?.story, project.summary, id);
    assert.equal(project.media?.length, mediaCounts[index], `${id} media`);
    assert.notEqual(project.media?.[0]?.kind, "video", `${id} hero is an image`);
    for (const video of project.media?.filter((item) => item.kind === "video") ?? []) assert.ok(video.poster, `${id} poster`);
    assert.ok(project.products.every((product) => product.href), `${id} product links`);
    for (const slug of project.relatedArticles ?? []) assert.ok(learningSlugs.has(slug), `${id} guide ${slug}`);
    assert.doesNotMatch(JSON.stringify(project), /\b\d{1,4}[A-Za-z]? [A-Z][a-z]+ (Street|St|Road|Rd|Avenue|Ave|Drive|Lane|Parade|Highway)\b/, `${id} street address`);
  });
  const roof = findCaseStudy(ids[0]!)!;
  assert.equal(caseStudyShowcase(roof), "featured");
  assert.deepEqual(caseStudyProductCategories(roof), ["roof-systems"]);
  assert.equal(roof.builder, "Thomas Archer Homes");
  assert.equal(roof.completed, "December 2025");
  assert.equal(roof.completedDate, "2025-12");
  assert.equal(roof.highlight, "Approx. 6.5m × 5m");
  assert.equal(roof.products[0]?.href, "/products/outdoor/external-roof-systems");
  assert.deepEqual(roof.sections?.map((section) => section.title), ["A North-Facing Outdoor Room", "Sun, Shade or Shelter at the Touch of a Button"]);
  assert.equal(roof.sections?.[0]?.paragraphs[0], "Overlooking stunning parklands, this north-facing outdoor entertaining area features Tiptop Blinds' most luxurious custom-made louvre roof system. The motorised louvres not only tilt and turn but retract to expose two-thirds of the roof to the open sky, allowing sunshine and natural light to flood the home.");
  const awnings = findCaseStudy(ids[1]!)!;
  assert.equal(caseStudyShowcase(awnings), "recent");
  assert.deepEqual(caseStudyProductCategories(awnings), ["awnings"]);
  assert.deepEqual(awnings.fabrics, [{ use: "Awnings", fabric: "Somerton Canvas – Marino Paperbark" }]);
  assert.equal(awnings.operation, "Manual (spring-loaded, self-locking arms)");
  assert.equal(awnings.products[0]?.name, "2 × Auto Canvas Awnings");
  assert.equal(awnings.products[0]?.href, "/products/awnings");
  assert.equal(awnings.completed, undefined);
  assert.deepEqual(awnings.sections?.map((section) => section.title), ["Complementing a Traditional Façade", "Simple, Effective Sun Protection"]);
});

test("the two Thomas Archer projects link to each other", () => {
  const roof = "glen-iris-retractable-louvre-roof-thomas-archer";
  const sheers = "highett-motorised-wavefold-sheer-curtains-thomas-archer";
  assert.deepEqual(findCaseStudy(roof)?.relatedProjectLinks, [{ title: "Motorised Wavefold Sheers, Highett", href: `/projects/case-studies/${sheers}` }]);
  assert.deepEqual(findCaseStudy(sheers)?.relatedProjectLinks, [{ title: "Retractable Louvre Roof, Glen Iris", href: `/projects/case-studies/${roof}` }]);
});
