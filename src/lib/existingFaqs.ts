import { cleanText, schemaEntities, type VisibleFaq } from "./schemaParity";

/** Recover only answers already supplied in the article or its existing schema. */
export function missingExistingFaqs(content: string, provided: VisibleFaq[] = []): VisibleFaq[] {
  const faqs = [...provided];
  for (const script of content.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      for (const entity of schemaEntities(JSON.parse(script[1] || "{}"))) {
        if (entity["@type"] !== "FAQPage" || !Array.isArray(entity['mainEntity'])) continue;
        for (const question of entity['mainEntity']) {
          if (typeof question?.name === "string" && typeof question?.acceptedAnswer?.text === "string") {
            faqs.push({ question: question.name, answer: question.acceptedAnswer.text });
          }
        }
      }
    } catch { /* Malformed legacy schema is not an answer source. */ }
  }
  const visibleText = cleanText(content.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\*\*/g, ""));
  const missing = new Map<string, VisibleFaq>();
  for (const faq of faqs) {
    if (cleanText(faq.question) && cleanText(faq.answer) && !visibleText.includes(cleanText(faq.question))) missing.set(faq.question, faq);
  }
  return [...missing.values()];
}

export function showExistingHtmlFaqs(content: string, faqs: VisibleFaq[]): string {
  if (!faqs.length) return content;
  const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const answers = faqs.map((faq) => `<h3>${escape(faq.question)}</h3><p>${escape(faq.answer)}</p>`).join("");
  const heading = /<h2\b[^>]*>\s*(?:Frequently\s+asked\s+questions|FAQs)\s*<\/h2>/i;
  return heading.test(content) ? content.replace(heading, (match) => match + answers) : `${content}<h2>Frequently Asked Questions</h2>${answers}`;
}