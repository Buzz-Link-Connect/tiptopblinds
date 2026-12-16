import test from "node:test";
import assert from "node:assert/strict";
import { EDITORIAL_CASE_STUDIES, usesEditorialDesign } from "@/data/caseStudyDesign";
import { caseStudies } from "@/data/projectCaseStudies";
import { caseStudySchema } from "@/lib/caseStudySchema";
import { projectImage } from "@/lib/projectImage";

const PILOT = "caulfield-north-black-motorised-blockout-roller-blinds";

test("the new case-study design is piloted on the Caulfield North black roller blinds page only", () => {
  assert.notEqual(EDITORIAL_CASE_STUDIES, "all");
  assert.deepEqual(caseStudies.filter((project) => usesEditorialDesign(project.id)).map((project) => project.id), [PILOT]);
});

test("the pilot keeps its project, breadcrumb, service and FAQ structured data", () => {
  const pilot = caseStudies.find((project) => project.id === PILOT);
  assert.ok(pilot);
  const types = caseStudySchema(pilot)["@graph"].map((entity) => entity["@type"]);
  assert.deepEqual(types, ["CreativeWork", "BreadcrumbList", "Service", "FAQPage"]);
});

test("listing photos in /public/projects are served as responsive WebP and CDN photos pass through", () => {
  const local = projectImage("/projects/glen-iris/hero.jpg", "100vw");
  assert.equal(local.src, "/projects/glen-iris/hero-1024w.webp");
  assert.match(local.srcSet ?? "", /hero-640w\.webp 640w.*hero-1600w\.webp 1600w/);
  assert.deepEqual(projectImage("/__l5e/assets-v1/abc/photo.webp", "100vw"), { src: "/__l5e/assets-v1/abc/photo.webp" });
});
