import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { getBlogPostBySlug } from "../data/blogPosts";
import { seoTitle } from "./seoTitle";

const posts = [
  {
    slug: "roller-blinds-cost-melbourne",
    date: "2026-12-02",
    metaTitle: "How Much Do Roller Blinds Cost in Melbourne?",
    renderedTitle: "How Much Do Roller Blinds Cost in Melbourne? | Tiptop Blinds",
  },
  {
    slug: "blockout-vs-sunscreen-roller-blinds",
    date: "2026-12-09",
    metaTitle: "Blockout vs Sunscreen Roller Blinds",
    renderedTitle: "Blockout vs Sunscreen Roller Blinds | Tiptop Blinds",
  },
  {
    slug: "roller-blinds-keep-heat-out",
    date: "2026-12-16",
    metaTitle: "Do Roller Blinds Keep Heat Out? Melbourne",
    renderedTitle: "Do Roller Blinds Keep Heat Out? Melbourne | Tiptop Blinds",
  },
] as const;

const plainMarkdown = (value: string) => value
  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
  .replace(/\*\*/g, "");

for (const expected of posts) {
  test(`${expected.slug} has its approved metadata and six matching FAQs`, () => {
    const post = getBlogPostBySlug(expected.slug);
    assert.ok(post);
    assert.equal(post.metaTitle, expected.metaTitle);
    assert.equal(post.publishedAt, expected.date);
    assert.equal(post.updatedAt, expected.date);
    assert.equal(post.category, "Buying Guides");
    assert.equal(post.author, "Tiptop Blinds Team");
    assert.equal(seoTitle(post.metaTitle!), expected.renderedTitle);
    assert.ok(expected.renderedTitle.length < 65);
    assert.ok(!post.metaTitle!.includes(" | Tiptop Blinds"));
    assert.equal(post.faqs?.length, 6);

    const faqSection = post.content.split("## Frequently asked questions")[1];
    assert.ok(faqSection);
    const visibleFaqs = [...faqSection.matchAll(/^### ([^\n]+)\n([^\n]+)/gm)];
    assert.equal(visibleFaqs.length, 6);
    visibleFaqs.forEach((match, index) => {
      assert.equal(match[1], post.faqs![index]!.question);
      assert.equal(plainMarkdown(match[2]!), post.faqs![index]!.answer);
    });
  });

  test(`${expected.slug} has one link to each requested target`, () => {
    const post = getBlogPostBySlug(expected.slug);
    assert.ok(post);
    const targets = [
      "/products/blinds/roller-blinds",
      "/products/blinds/blockout-blinds",
      "/products/blinds/sheer-roller-blinds",
      "/products/blinds/double-roller-blinds",
      "/products/blinds/roller-blinds#roller-quote",
    ];
    const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
    assert.ok(sitemap.includes(`<loc>https://tiptopblinds.com.au/blog/${expected.slug}</loc>`));
    for (const target of targets) {
      const linkCount: number = post.content.split(`](${target})`).length - 1;
      assert.equal(linkCount, 1, target);
    }
    if (expected.slug === "roller-blinds-keep-heat-out") {
      assert.equal(post.content.split("](/products/motorisation/motorised-roller-blinds)").length - 1, 1);
    }
  });
}
