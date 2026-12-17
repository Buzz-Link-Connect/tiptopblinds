import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { usesEditorialDesign } from "@/data/caseStudyDesign";
import { caseStudies, type CaseStudy } from "@/data/projectCaseStudies";
import { CASE_STUDY_QUESTIONS } from "@/data/caseStudyQuestions";
import { CASE_STUDY_LAST_REVISED, caseStudySchema, caseStudySeo } from "@/lib/caseStudySchema";
import { caseStudyHeroLayout, splitCaseStudyMedia } from "@/lib/caseStudyHero";
import { caseStudyPriceGuide } from "@/lib/caseStudyGuides";
import { projectImage } from "@/lib/projectImage";

const PILOT = "caulfield-north-black-motorised-blockout-roller-blinds";
const SITE = "https://tiptopblinds.com.au";
const BUSINESS = { "@id": `${SITE}/#business` };
const find = (id: string): CaseStudy => {
  const project = caseStudies.find((item) => item.id === id);
  assert.ok(project, id);
  return project;
};
type Entity = Record<string, unknown>;
const entity = (project: CaseStudy, type: string): Entity => {
  const match = (caseStudySchema(project)["@graph"] as Entity[]).find((item) => item["@type"] === type);
  assert.ok(match, `${project.id} ${type}`);
  return match;
};

test("every case study uses the editorial design", () => {
  assert.deepEqual(caseStudies.filter((project) => !usesEditorialDesign(project.id)), []);
});

test("each case study has page, site, breadcrumb, article, service and FAQ structured data", () => {
  for (const project of caseStudies) {
    const types = caseStudySchema(project)["@graph"].map((item) => item["@type"]);
    assert.deepEqual(types, ["WebPage", "WebSite", "BreadcrumbList", "Article", "Service", ...(project.faqs?.length ? ["FAQPage"] : [])], project.id);
  }
});

test("structured data points at the sitewide business and carries no product offers, ratings, reviews or street addresses", () => {
  for (const project of caseStudies) {
    const json = JSON.stringify(caseStudySchema(project));
    assert.doesNotMatch(json, /"(Product|Offer|AggregateRating|Review)"|streetAddress|"review"|"offers"/, project.id);
    const article = entity(project, "Article");
    assert.deepEqual(article["author"], BUSINESS);
    assert.deepEqual(article["publisher"], BUSINESS);
    assert.deepEqual(entity(project, "Service")["provider"], BUSINESS);
    assert.deepEqual(entity(project, "WebSite")["publisher"], BUSINESS);
    const place = article["contentLocation"] as { address: Entity };
    assert.equal(place.address["addressLocality"], project.suburb);
    assert.equal(place.address["addressRegion"], "VIC");
    assert.equal(place.address["addressCountry"], "AU");
  }
});

test("the breadcrumb is Home, Projects, then the page", () => {
  const items = entity(find(PILOT), "BreadcrumbList")["itemListElement"] as Entity[];
  assert.deepEqual(items.map((item) => item["item"]), [SITE, `${SITE}/projects`, `${SITE}/projects/case-studies/${PILOT}`]);
});

test("every project photo is a captioned image and every clip has a thumbnail and a full ISO date", () => {
  for (const project of caseStudies) {
    const article = entity(project, "Article");
    const photos = project.media?.filter((item) => item.kind !== "video") ?? [];
    const images = (article["image"] ?? []) as Entity[];
    assert.deepEqual(images.map((image) => image["caption"]), photos.map((photo) => photo.alt), project.id);
    for (const image of images) assert.match(String(image["url"]), /^https:\/\/tiptopblinds\.com\.au\//);
    for (const photo of photos) assert.doesNotMatch(photo.alt, /\b(image|photo|picture) of\b/i, photo.alt);
    const videos = (article["video"] ?? []) as Entity[];
    assert.equal(videos.length, project.media?.filter((item) => item.kind === "video").length ?? 0, project.id);
    for (const video of videos) {
      assert.match(String(video["thumbnailUrl"]), /^https:\/\//, project.id);
      assert.match(String(video["contentUrl"]), /^https:\/\/.+\.mp4$/, project.id);
      assert.match(String(video["uploadDate"]), /^\d{4}-\d{2}-\d{2}$/, project.id);
      assert.ok(video["name"] && video["description"]);
    }
    const page = entity(project, "WebPage");
    assert.equal(page["inLanguage"], "en-AU");
    if (images.length) assert.deepEqual(page["primaryImageOfPage"], { "@id": images[0]?.["@id"] });
  }
});

test("each case study has a unique title of 60 characters or fewer, a description of 155 or fewer and a share image", () => {
  const titles = new Set<string>();
  for (const project of caseStudies) {
    const seo = caseStudySeo(project);
    assert.ok(seo.title.length <= 60, `${project.id} title ${seo.title.length}`);
    assert.match(seo.title, /Tiptop Blinds$/);
    assert.ok(seo.description.length <= 155, `${project.id} description ${seo.description.length}`);
    assert.ok(!titles.has(seo.title), `duplicate title ${seo.title}`);
    titles.add(seo.title);
    assert.equal(seo.url, `${SITE}/projects/case-studies/${project.id}`);
    assert.match(seo.shareImage?.url ?? "", /^https:\/\/tiptopblinds\.com\.au\/.+-share\.jpg$/, project.id);
    assert.equal(seo.shareImage?.width, 1200);
  }
});

test("every case study has a search-style question for its story and a two to three sentence summary", () => {
  for (const project of caseStudies) {
    const question = CASE_STUDY_QUESTIONS[project.id];
    assert.ok(question, project.id);
    assert.match(question, /^Why .+\?$/);
    if (project.suburb !== "Melbourne") assert.ok(question.includes(project.suburb), `${project.id} question names the suburb`);
    assert.ok(project.summary, `${project.id} summary`);
    const sentences = project.summary.split(/(?<=[.!?])\s+(?=[A-Z])/).length;
    assert.ok(sentences >= 2 && sentences <= 3, `${project.id} has ${sentences} summary sentences`);
    assert.ok(project.summary.includes("Tiptop Blinds") && (project.suburb === "Melbourne" || project.summary.includes(project.suburb)), project.id);
  }
});

test("only roller blind projects link to the roller blind price guide", () => {
  assert.deepEqual(caseStudyPriceGuide(find(PILOT)), { href: "/blog/roller-blinds-cost-melbourne", label: "Read our roller blind price guide" });
  assert.equal(caseStudyPriceGuide(find("glen-iris-retractable-louvre-roof-thomas-archer")), null);
  assert.equal(caseStudyPriceGuide(find("mordialloc-chiki-chan-black-timber-plantation-shutters")), null);
  assert.equal(caseStudyPriceGuide(find("glenroy-auto-canvas-awnings")), null);
  assert.equal(caseStudyPriceGuide(find("kooyong-kumo-motorised-folding-arm-awning"))?.href, "/blog/folding-arm-awnings-pricing-melbourne");
});

test("portrait or smaller hero photos use the split layout and wide photos run edge to edge", () => {
  assert.equal(caseStudyHeroLayout(find(PILOT).media?.[0]?.src), "split");
  assert.equal(caseStudyHeroLayout(find("cremorne-office-motorised-double-roller-blinds").media?.[0]?.src), "split");
  assert.equal(caseStudyHeroLayout(find("elsternwick-heritage-home-motorised-roller-blinds").media?.[0]?.src), "full");
  assert.equal(caseStudyHeroLayout(undefined), "split");
});

test("a gallery needs three or more items; fewer join the story", () => {
  const photo = (name: string) => ({ src: name, kind: "image" as const });
  const clip = (name: string) => ({ src: name, kind: "video" as const });
  assert.deepEqual(splitCaseStudyMedia([photo("a"), clip("b")], 1), { inline: [photo("a"), clip("b")], gallery: [] });
  assert.deepEqual(splitCaseStudyMedia([photo("a"), photo("b"), photo("c")], 2), { inline: [], gallery: [photo("a"), photo("b"), photo("c")] });
  const five = splitCaseStudyMedia([photo("a"), photo("b"), clip("c"), photo("d"), photo("e")], 1);
  assert.deepEqual(five.inline, [photo("a")]);
  assert.equal(five.gallery.length, 4);
});

test("the Marmont Bar page opens on the cropped signage photo", () => {
  assert.match(find("marmont-bar-crown").media?.[0]?.src ?? "", /marmont-bar-crown-southbank-signage\.webp$/);
});

test("the sitemap dates every case study and llms.txt lists each one with roller blinds first", () => {
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  const llms = readFileSync("public/llms.txt", "utf8");
  for (const project of caseStudies) {
    const path = `/projects/case-studies/${project.id}`;
    assert.ok(sitemap.includes(`<loc>${SITE}${path}</loc><lastmod>${CASE_STUDY_LAST_REVISED}</lastmod>`), `${project.id} sitemap`);
    assert.ok(llms.includes(`](${path}): ${caseStudySeo(project).description}`), `${project.id} llms.txt`);
  }
  const sections = [...llms.matchAll(/^## (.+) \(case studies\)$/gm)].map((match) => match[1]);
  assert.equal(sections[0], "Roller blind projects");
  assert.ok(sections.length >= 4);
});

test("listing photos in /public/projects are served as responsive WebP and CDN photos pass through", () => {
  const local = projectImage("/projects/glen-iris/hero.jpg", "100vw");
  assert.equal(local.src, "/projects/glen-iris/hero-1024w.webp");
  assert.match(local.srcSet ?? "", /hero-640w\.webp 640w.*hero-1600w\.webp 1600w/);
  assert.deepEqual(projectImage("/__l5e/assets-v1/abc/photo.webp", "100vw"), { src: "/__l5e/assets-v1/abc/photo.webp" });
  assert.equal(projectImage("/projects/mount-eliza/me-39.jpg", "100vw").src, "/projects/mount-eliza/me-39-1024w.webp");
});
