/** One page entity per type. Nested entities (offers, addresses, etc.) stay intact. */
export type SchemaEntity = Record<string, unknown>;
export interface VisibleFaq { question: string; answer: string }
const record = (value: unknown): value is SchemaEntity => !!value && typeof value === "object" && !Array.isArray(value);
export const cleanText = (text: string) => text.replace(/\s+/g, " ").trim();

export function schemaEntities(value: unknown): SchemaEntity[] {
  if (Array.isArray(value)) return value.flatMap(schemaEntities);
  if (!record(value)) return [];
  if (Array.isArray(value["@graph"])) return value["@graph"].flatMap(schemaEntities);
  return value["@type"] ? [value] : [];
}

export function uniquePageSchemas(values: unknown[], faqs: VisibleFaq[]): SchemaEntity[] {
  const entities = values.flatMap(schemaEntities);
  const seen = new Set<string>();
  const result: SchemaEntity[] = [];
  // Page-specific schemas take precedence over sitewide defaults.
  for (const entity of [...entities].reverse()) {
    const types = Array.isArray(entity["@type"]) ? entity["@type"].map(String) : [String(entity["@type"])];
    if (types.includes("FAQPage") || types.some((type) => seen.has(type))) continue;
    types.forEach((type) => seen.add(type));
    result.unshift(entity);
  }
  const questions = new Map<string, VisibleFaq>();
  for (const faq of faqs) {
    const question = cleanText(faq.question), answer = cleanText(faq.answer);
    if (question && answer) questions.set(question, { question, answer });
  }
  if (questions.size) result.push({
    "@type": "FAQPage",
    mainEntity: [...questions.values()].map(({ question, answer }) => ({
      "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  });
  return result;
}

export function schemaJson(entities: SchemaEntity[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": entities }).replace(/</g, "\\u003c");
}