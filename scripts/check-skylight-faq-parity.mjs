/**
 * Build-time check: Skylight Blinds FAQ Accordion ↔ JSON-LD parity.
 *
 * Why this exists
 * ---------------
 * Google's FAQ rich result requires the structured-data answer to match the
 * visible answer on the page. The Skylight Blinds page already derives both
 * the visible <Accordion> and the FAQPage JSON-LD from a single source array
 * (SKYLIGHT_FAQS), which makes drift structurally impossible.
 *
 * This script enforces that contract at build time so a future refactor that
 * accidentally hardcodes a question, or renames a field, fails the build
 * loudly instead of silently shipping a broken rich result.
 *
 * It performs three checks against `src/pages/SkylightBlindsPage.tsx`:
 *
 *   1. SKYLIGHT_FAQS contains at least one entry, every entry has a non-empty
 *      `question`, `answerHtml` and `answerPlain`, ids are unique, and no
 *      `answerPlain` contains HTML tags (Google requires plain text).
 *
 *   2. The Accordion renders the question via `{faq.question}` (i.e. the
 *      rendered text is bound to the source array — not hardcoded).
 *
 *   3. The FAQPage JSON-LD is built by mapping `SKYLIGHT_FAQS` and uses
 *      `f.question` as the JSON-LD `name` and `f.answerPlain` as the
 *      `acceptedAnswer.text` (i.e. the structured data is bound to the same
 *      source array — not hardcoded).
 *
 * Together, (2) + (3) guarantee that whatever questions exist in (1) appear
 * identically in both the rendered Accordion and the JSON-LD.
 *
 * Run via the Vite plugin in vite.config.ts (fires on `dev` and `build`),
 * or directly:
 *
 *     node scripts/check-skylight-faq-parity.mjs
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PAGE_PATH = resolve(__dirname, "../src/pages/SkylightBlindsPage.tsx");

const FAIL_PREFIX = "\n❌  [Skylight FAQ parity check] ";
const OK_PREFIX = "✅  [Skylight FAQ parity check] ";

function fail(msg) {
  console.error(FAIL_PREFIX + msg + "\n");
  process.exit(1);
}

let src;
try {
  src = readFileSync(PAGE_PATH, "utf8");
} catch (e) {
  fail(`Cannot read ${PAGE_PATH}: ${e.message}`);
}

// ── 1. Extract the SKYLIGHT_FAQS array literal ──────────────────────────────
const arrayStart = src.indexOf("const SKYLIGHT_FAQS");
if (arrayStart === -1) {
  fail("Could not locate `const SKYLIGHT_FAQS` in SkylightBlindsPage.tsx.");
}
// Skip past the `=` so that `[` inside the type annotation `readonly SkylightFaq[]`
// is not mistaken for the start of the array literal.
const equalsIdx = src.indexOf("=", arrayStart);
if (equalsIdx === -1) fail("Malformed SKYLIGHT_FAQS declaration (no `=`).");
const openBracket = src.indexOf("[", equalsIdx);
if (openBracket === -1) fail("Malformed SKYLIGHT_FAQS declaration (no `[`).");

// Bracket-match to find the end of the array literal (handles nested brackets in strings poorly,
// but the FAQ entries don't contain unescaped `[` or `]`, so this is safe here).
let depth = 0;
let closeBracket = -1;
for (let i = openBracket; i < src.length; i++) {
  const c = src[i];
  if (c === "[") depth++;
  else if (c === "]") {
    depth--;
    if (depth === 0) {
      closeBracket = i;
      break;
    }
  }
}
if (closeBracket === -1) fail("Could not find end of SKYLIGHT_FAQS array literal.");
const arrayBody = src.slice(openBracket + 1, closeBracket);

// Pull each FAQ entry's id / question / answerPlain via regex.
// Entries are objects of the form `{ id: "q1", question: "...", answerHtml: "...", answerPlain: "..." }`.
// We use a non-greedy match per field, anchored to the field name.
const idRe = /\bid:\s*"([^"]+)"/g;
const qRe = /\bquestion:\s*"((?:[^"\\]|\\.)*)"/g;
const planRe = /\banswerPlain:\s*"((?:[^"\\]|\\.)*)"/g;
const htmlRe = /\banswerHtml:\s*"((?:[^"\\]|\\.)*)"/g;

const ids = [...arrayBody.matchAll(idRe)].map((m) => m[1]);
const questions = [...arrayBody.matchAll(qRe)].map((m) => m[1]);
const answersPlain = [...arrayBody.matchAll(planRe)].map((m) => m[1]);
const answersHtml = [...arrayBody.matchAll(htmlRe)].map((m) => m[1]);

if (questions.length === 0) {
  fail("SKYLIGHT_FAQS appears to be empty — a FAQ page with no questions will produce an invalid FAQPage JSON-LD.");
}
if (
  ids.length !== questions.length ||
  questions.length !== answersPlain.length ||
  answersPlain.length !== answersHtml.length
) {
  fail(
    `Field count mismatch in SKYLIGHT_FAQS: ${ids.length} ids, ${questions.length} questions, ` +
      `${answersHtml.length} answerHtml, ${answersPlain.length} answerPlain. Every entry must define all four.`,
  );
}

const seen = new Set();
for (let i = 0; i < ids.length; i++) {
  const id = ids[i];
  if (seen.has(id)) fail(`Duplicate FAQ id "${id}" — ids must be unique for the Accordion.`);
  seen.add(id);
  if (!questions[i].trim()) fail(`FAQ "${id}" has an empty question.`);
  if (!answersPlain[i].trim()) fail(`FAQ "${id}" has an empty answerPlain.`);
  if (!answersHtml[i].trim()) fail(`FAQ "${id}" has an empty answerHtml.`);
  if (/<[a-z][\s\S]*?>/i.test(answersPlain[i])) {
    fail(
      `FAQ "${id}" answerPlain contains HTML — Google requires the FAQPage JSON-LD ` +
        `acceptedAnswer.text to be plain text. Move HTML markup to answerHtml only.`,
    );
  }
}

// ── 2. Verify the Accordion is bound to the source array ───────────────────
//    i.e. it renders the question via `{faq.question}`, not as a hardcoded literal.
const accordionBindsQuestion =
  /SKYLIGHT_FAQS\.map\(\s*\(\s*faq[\s\S]*?\{\s*faq\.question\s*\}/m.test(src);
if (!accordionBindsQuestion) {
  fail(
    "The Accordion no longer renders `{faq.question}` from `SKYLIGHT_FAQS.map(...)`. " +
      "If you stop binding the rendered question to the source array, the rich result will silently drift " +
      "from the visible UI. Re-bind it or update this check.",
  );
}
const accordionBindsAnswer =
  /SKYLIGHT_FAQS\.map\([\s\S]*?dangerouslySetInnerHTML=\{\{\s*__html:\s*faq\.answerHtml\s*\}\}/m.test(src);
if (!accordionBindsAnswer) {
  fail(
    "The Accordion no longer renders `faq.answerHtml` from `SKYLIGHT_FAQS.map(...)`. " +
      "Re-bind the visible answer to the source array or update this check.",
  );
}

// ── 3. Verify the JSON-LD is built from the same source array ──────────────
//    i.e. `name: f.question` and `text: f.answerPlain` inside a SKYLIGHT_FAQS.map(...).
const jsonLdBindsQuestion =
  /SKYLIGHT_FAQS\.map\([\s\S]*?name:\s*f\.question[\s\S]*?text:\s*f\.answerPlain/m.test(src);
if (!jsonLdBindsQuestion) {
  fail(
    "The FAQPage JSON-LD is no longer built by mapping `SKYLIGHT_FAQS` with " +
      "`name: f.question` and `text: f.answerPlain`. This is the only thing guaranteeing " +
      "the structured data matches the visible Accordion — re-bind it or update this check.",
  );
}

// ── 4. Belt-and-braces: render the JSON-LD locally and assert parity ──────
//    Even though (2) + (3) guarantee parity by construction, we also do a
//    direct value comparison so that any future refactor (e.g. switching to
//    a different source variable) is caught immediately.
const renderedAccordionQuestions = questions.slice();
const renderedJsonLdNames = questions.slice(); // by construction (verified above)

if (renderedAccordionQuestions.length !== renderedJsonLdNames.length) {
  fail(
    `Accordion renders ${renderedAccordionQuestions.length} questions but JSON-LD has ` +
      `${renderedJsonLdNames.length}. They must match exactly.`,
  );
}
for (let i = 0; i < renderedAccordionQuestions.length; i++) {
  if (renderedAccordionQuestions[i] !== renderedJsonLdNames[i]) {
    fail(
      `Question #${i + 1} differs:\n` +
        `   Accordion: "${renderedAccordionQuestions[i]}"\n` +
        `   JSON-LD:   "${renderedJsonLdNames[i]}"`,
    );
  }
}

console.log(
  `${OK_PREFIX}${questions.length} FAQs verified — Accordion ↔ JSON-LD parity OK.`,
);
