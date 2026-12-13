import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";

const PRIVATE_IDENTIFIERS = /telford|molesworth|ercildoune|arbor ?st|arborstr|melby|dickens|moonya|sunderland|captain|milford/i;
const TEXT_EXTENSIONS = new Set([".ts", ".tsx", ".xml", ".txt", ".json"]);
const MEDIA_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".mp4", ".webm"]);

const filesUnder = (root: string): string[] => readdirSync(root, { withFileTypes: true }).flatMap((entry) => {
  const path = join(root, entry.name);
  return entry.isDirectory() ? filesUnder(path) : [path];
});

const textFiles = ["src", "public", "supabase/functions"].flatMap(filesUnder).filter((path) =>
  TEXT_EXTENSIONS.has(extname(path)) && !path.endsWith("routeTree.gen.ts") && !path.endsWith("clientProjectPrivacy.test.ts")
);

const preservedRoutesAndCodeNames = [
  /\/projects\/residential\/13a-telford-highett/g,
  /\/projects\/telford-highett/g,
  /\/13a-telford-highett/g,
  /\/?molesworth-melbourne-project/g,
  /TelfordHighettPage/g,
  /telfordFaqs/g,
];

test("public copy contains no client street identifiers outside preserved URLs", () => {
  for (const path of textFiles) {
    let content = readFileSync(path, "utf8");
    for (const allowed of preservedRoutesAndCodeNames) content = content.replace(allowed, "");
    assert.doesNotMatch(content, PRIVATE_IDENTIFIERS, path);
  }
});

test("public media filenames contain no client street identifiers", () => {
  const mediaFiles = ["public", "src/assets"].flatMap(filesUnder).filter((path) =>
    MEDIA_EXTENSIONS.has(extname(path)) || path.endsWith(".asset.json")
  );
  for (const path of mediaFiles) assert.doesNotMatch(path, PRIVATE_IDENTIFIERS, path);
});
