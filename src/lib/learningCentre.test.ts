import { test } from "node:test";
import { strict as assert } from "node:assert";
import { blogPosts } from "@/data/blogPosts";
import { learningTopics } from "@/data/learningCentre";

test("learning centre links only to existing blog posts with matching titles", () => {
  for (const topic of learningTopics) {
    for (const a of topic.articles) {
      assert.equal(blogPosts.find((p) => p.slug === a.slug)?.title, a.title, a.slug);
    }
  }
});
