import { parse, type DefaultTreeAdapterMap } from "parse5";
import { cleanText, schemaEntities, schemaJson, uniquePageSchemas, type VisibleFaq } from "./schemaParity";

type Node = DefaultTreeAdapterMap["node"];
type Element = DefaultTreeAdapterMap["element"];
const isElement = (node: Node): node is Element => "tagName" in node;
const attr = (node: Element, name: string) => node.attrs.find((a) => a.name === name)?.value;
const children = (node: Node): Node[] => "childNodes" in node ? node.childNodes : [];
const text = (node: Node): string => node.nodeName === "#text" && "value" in node ? node.value : children(node).map(text).join("");
function descendants(node: Node): Element[] { return children(node).flatMap((child) => [...(isElement(child) ? [child] : []), ...descendants(child)]); }

/** Edit only JSON-LD payloads; preserve every byte of visual HTML and tracking. */
export function normalizeSchemaHtml(html: string): string {
  const document = parse(html, { sourceCodeLocationInfo: true });
  const elements = descendants(document);
  const scripts = elements.filter((node) => node.tagName === "script" && attr(node, "type") === "application/ld+json");
  if (!scripts.length) return html;
  const values: unknown[] = scripts.map((script) => { try { return JSON.parse(text(script)); } catch { return {}; } });
  const faqs: VisibleFaq[] = [];
  for (const node of elements) {
    if (node.tagName === "button" && attr(node, "data-radix-collection-item") !== undefined) {
      const answer = elements.find((element) => attr(element, "aria-labelledby") === attr(node, "id"));
      if (answer && cleanText(text(node)).includes("?")) faqs.push({ question: text(node), answer: text(answer) });
    }
    if (node.tagName === "details") {
      const summary = children(node).find((child) => isElement(child) && child.tagName === "summary");
      if (summary) faqs.push({ question: text(summary).replace(/\s*[+]\s*$/, ""), answer: children(node).filter((child) => child !== summary).map(text).join(" ") });
    }
  }
  // Editorial FAQs render as headings followed by paragraphs, not accordions.
  const declared = values.flatMap(schemaEntities).filter((entity) => entity["@type"] === "FAQPage");
  for (const entity of declared) {
    if (!Array.isArray(entity['mainEntity'])) continue;
    for (const question of entity['mainEntity']) {
      if (!question || typeof question !== "object" || typeof question.name !== "string") continue;
      const heading = elements.find((node) => /^(h[2-6]|p)$/.test(node.tagName) && cleanText(text(node)) === cleanText(question.name));
      if (!heading?.parentNode) continue;
      const siblings = children(heading.parentNode), index = siblings.indexOf(heading);
      const answers: string[] = [];
      for (const sibling of siblings.slice(index + 1)) {
        if (isElement(sibling) && /^h[1-6]$/.test(sibling.tagName)) break;
        if (isElement(sibling) && ["p", "ul", "ol"].includes(sibling.tagName)) answers.push(text(sibling));
      }
      if (answers.length) faqs.push({ question: question.name, answer: answers.join(" ") });
    }
  }
  const normalized = schemaJson(uniquePageSchemas(values, faqs));
  const edits = scripts.flatMap((script, index) => {
    const location = script.sourceCodeLocation;
    if (!location?.startTag || !location.endTag) return [];
    const original = text(script).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    return [
      { start: location.startTag.endOffset - 1, end: location.startTag.endOffset - 1, value: ` data-schema-source="${original}"` },
      { start: location.startTag.endOffset, end: location.endTag.startOffset, value: index === 0 ? normalized : "{}" },
    ];
  });
  for (const edit of [...edits].reverse()) html = html.slice(0, edit.start) + edit.value + html.slice(edit.end);
  return html;
}