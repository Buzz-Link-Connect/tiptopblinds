import { cleanText, schemaEntities, schemaJson, uniquePageSchemas, type VisibleFaq } from "./schemaParity";

const sources = new WeakMap<HTMLScriptElement, { original: string; normalized: string }>();

/** Keeps client navigation aligned with the same server-rendered schema policy. */
export function syncPageSchemas(): void {
  const scripts = [...document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')];
  if (!scripts.length) return;
  const values: unknown[] = scripts.map((script) => {
    const current = script.textContent || "{}";
    const previous = sources.get(script);
    const original = previous
      ? current === previous.normalized ? previous.original : current
      : script.getAttribute("data-schema-source") ?? current;
    sources.set(script, { original, normalized: current });
    try { return JSON.parse(original); } catch { return {}; }
  });
  const faqs: VisibleFaq[] = [];
  for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-radix-collection-item]')) {
    const answer = [...document.querySelectorAll('[aria-labelledby]')].find((node) => node.getAttribute("aria-labelledby") === button.id);
    const question = cleanText(button.textContent || "");
    if (answer && question.includes("?")) faqs.push({ question, answer: answer.textContent || "" });
  }
  for (const details of document.querySelectorAll("details")) {
    const summary = details.querySelector("summary");
    if (summary) faqs.push({ question: (summary.textContent || "").replace(/\s*[+]\s*$/, ""), answer: [...details.children].filter((child) => child !== summary).map((child) => child.textContent || "").join(" ") });
  }
  for (const entity of values.flatMap(schemaEntities).filter((entity) => entity["@type"] === "FAQPage")) {
    if (!Array.isArray(entity['mainEntity'])) continue;
    for (const question of entity['mainEntity']) {
      if (!question || typeof question !== "object" || typeof question.name !== "string") continue;
      const heading = [...document.querySelectorAll("h2,h3,h4,h5,h6,p")].find((node) => cleanText(node.textContent || "") === cleanText(question.name));
      if (!heading) continue;
      const answers: string[] = [];
      for (let node = heading.nextElementSibling; node && !/^H[1-6]$/.test(node.tagName); node = node.nextElementSibling) {
        if (["P", "UL", "OL"].includes(node.tagName)) answers.push(node.textContent || "");
      }
      if (answers.length) faqs.push({ question: question.name, answer: answers.join(" ") });
    }
  }
  const normalized = schemaJson(uniquePageSchemas(values, faqs));
  scripts.forEach((script, index) => {
    const value = index === 0 ? normalized : "{}";
    const source = sources.get(script);
    if (source) source.normalized = value;
    if (script.textContent !== value) script.textContent = value;
  });
}