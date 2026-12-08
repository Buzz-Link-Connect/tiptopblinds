import { test } from "node:test";
import { strict as assert } from "node:assert";

const origin = "http://localhost:8080";

async function pageText(path: string) {
  const response = await fetch(`${origin}${path}`);
  assert.equal(response.status, 200);
  return (await response.text()).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
}

function fitoutRanges(text: string, bedrooms: number) {
  return [...text.matchAll(new RegExp(`${bedrooms}-bed(?:room)?[^$]{0,160}\\$([\\d,]+)\\s*(?:and|to|[–-])\\s*\\$([\\d,]+)`, "g"))]
    .map((match) => [Number(match[1]?.replaceAll(",", "")), Number(match[2]?.replaceAll(",", ""))]);
}

test("three-bedroom fit-outs cost 2400 to 6000 AUD", async () => {
  const ranges = fitoutRanges(await pageText("/products/blinds"), 3);
  assert.ok(ranges.length >= 3);
  for (const range of ranges) assert.deepEqual(range, [2400, 6000]);
});

test("four-bedroom fit-outs cost 3500 to 9000 AUD", async () => {
  for (const path of ["/", "/products/blinds/roller-blinds"]) {
    const ranges = fitoutRanges(await pageText(path), 4);
    assert.ok(ranges.length > 0);
    for (const range of ranges) assert.deepEqual(range, [3500, 9000]);
  }
});

test("standard manufacture and delivery ranges are two to four weeks", async () => {
  for (const path of ["/", "/products/blinds/roller-blinds", "/products/blinds/skylight-blinds", "/products/awnings/folding-arm-awnings", "/products/outdoor/zipscreens", "/blog/how-long-do-custom-blinds-take-in-melbourne"]) {
    const text = await pageText(path);
    const ranges = [...text.matchAll(/(?:Lead time:?|install(?:ation)? is (?:typically|usually)|takes?|delivers in|delivered (?:within|in)|manufacture[^.]{0,80}?)(?:\s|[^\d]){0,20}(\d+)[–-](\d+) weeks/gi)];
    assert.ok(ranges.length > 0, path);
    for (const range of ranges) assert.deepEqual([Number(range[1]), Number(range[2])], [2, 4], path);
  }
});

test("stated product warranty durations are five years", async () => {
  for (const path of ["/products/awnings/folding-arm-awnings", "/products/outdoor/external-venetians"]) {
    const text = await pageText(path);
    const durations = [...text.matchAll(/(\d+)[ -]year (?:fade )?warrant(?:y|ies)/gi)].map((match) => Number(match[1]));
    assert.ok(durations.length > 0);
    assert.ok(durations.every((years) => years === 5));
  }
});

test("business structured addresses use the en-dash Buckland Street address", async () => {
  for (const path of ["/", "/about", "/showroom", "/contact", "/service-areas/clayton"]) {
    const response = await fetch(`${origin}${path}`);
    const html = await response.text();
    const addresses = [...html.matchAll(/"streetAddress"\s*:\s*"([^"]+)"/g)].map((match) => match[1]);
    assert.ok(addresses.length > 0, path);
    for (const address of addresses) assert.equal(address, "46–50 Buckland Street");
  }
});
test("batch 8: no aggregateRating markup or retired trust claims", async () => {
  const { readdirSync, readFileSync, statSync } = await import("node:fs");
  const walk = (d: string): string[] => readdirSync(d).flatMap((n) => { const p = `${d}/${n}`; return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|txt)$/.test(p) && !p.endsWith(".test.ts") ? [p] : []; });
  const text = [...walk("src"), "public/llms.txt"].map((f) => readFileSync(f, "utf8")).join("\n");
  assert.doesNotMatch(text, /aggregateRating|65\+ years|1,500\+ happy|500\+ verified|5-Star Rated|5★/i);
});
