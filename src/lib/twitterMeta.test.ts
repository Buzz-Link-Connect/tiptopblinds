import { test } from "node:test";
import { strict as assert } from "node:assert";
import { mirrorTwitterMeta } from "./twitterMeta";

test("roller Twitter tags use its own OG title and description, not homepage defaults", () => {
  const title = "Roller Blinds Melbourne | Blockout & Sunscreen | Tiptop Blinds";
  const description = "Premium custom-made roller blinds in Melbourne.";
  const meta = mirrorTwitterMeta([
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:title", content: "Homepage" },
    { name: "twitter:description", content: "Generic homepage description" },
  ]);
  assert.equal(meta.find((tag) => tag?.name === "twitter:title")?.content, title);
  assert.equal(meta.find((tag) => tag?.name === "twitter:description")?.content, description);
  assert.equal(meta.filter((tag) => tag?.name === "twitter:title").length, 1);
  assert.equal(meta.filter((tag) => tag?.name === "twitter:description").length, 1);
});