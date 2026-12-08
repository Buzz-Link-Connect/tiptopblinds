import { test } from "node:test";
import { strict as assert } from "node:assert";
import { blogPosts } from "@/data/blogPosts";
import { learningTopics } from "@/data/learningCentre";
import { searchLearningCentre } from "@/lib/learningSearch";

test("learning centre links only to existing blog posts with matching titles", () => {
  for (const topic of learningTopics) {
    for (const a of topic.articles) {
      assert.equal(blogPosts.find((p) => p.slug === a.slug)?.title, a.title, a.slug);
    }
  }
});

test("learning search finds product guides across topics with case-insensitive keywords", () => {
  const results = searchLearningCentre("ROLLER blinds");
  assert.ok(results.some((result) => result.id === "roller-blinds-cost-melbourne"));
  assert.ok(results.some((result) => result.id === "blockout-vs-sunscreen-roller-blinds"));
  assert.equal(new Set(results.map((result) => result.id)).size, results.length);
});

test("learning search finds project details and requires every keyword", () => {
  assert.deepEqual(searchLearningCentre("ravenhall staircase").map((result) => result.id), ["ravenhall-office"]);
  assert.deepEqual(searchLearningCentre("roller nonexistentkeyword"), []);
  assert.deepEqual(searchLearningCentre("   "), []);
});
