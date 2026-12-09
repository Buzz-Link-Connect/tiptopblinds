/**
 * Reusable project case-study template data.
 * To add a project: append one object to `caseStudies` below. Only `id`, `title`,
 * `suburb`, `type`, `products` and at least one of `story`/`challenge`/`solution` are required;
 * every other section is hidden when left out. Use the client's real wording — never invent prices.
 */
import { clientProjects } from "./learningCentre";

export interface CaseStudyProduct { name: string; href?: string; detail?: string }
export interface CaseStudyMedia { src: string; alt: string; kind?: "image" | "video"; poster?: string }

export interface CaseStudy {
  id: string;
  title: string;
  suburb: string;
  /** Street or area, shown only when the client is happy to publish it. */
  address?: string;
  type: "Residential" | "Commercial" | "Hospitality";
  completed?: string;
  client?: string;
  builder?: string;
  architect?: string;
  /** What they needed. */
  challenge?: string[];
  /** What we did. */
  solution?: string[];
  /** Full write-up when it isn't split into needs / solution. */
  story?: string[];
  products: CaseStudyProduct[];
  /** e.g. "$4,800 installed" — only when the client or office supplied it. */
  price?: string;
  priceNote?: string;
  result?: string;
  testimonial?: { quote: string; name: string };
  media?: CaseStudyMedia[];
}

const productLinks: [RegExp, string][] = [
  [/sunscreen|mesh/i, "/products/blinds/sheer-roller-blinds"],
  [/blockout/i, "/products/blinds/blockout-blinds"],
  [/double roller/i, "/products/blinds/double-roller-blinds"],
  [/motoris|motor/i, "/motorisation"],
  [/roller/i, "/products/blinds/roller-blinds"],
];
export const linkForProduct = (name: string) => productLinks.find(([re]) => re.test(name))?.[1];

export const caseStudies: CaseStudy[] = clientProjects.map((p) => {
  const [suburb, ...rest] = p.location.split(" · ");
  return {
    id: p.id,
    title: p.name,
    suburb,
    builder: rest.length ? rest.join(" · ") : undefined,
    type: (p.type as CaseStudy["type"]) ?? "Residential",
    story: [p.story],
    products: p.products.map((name) => ({ name, href: linkForProduct(name) })),
  };
});

export const findCaseStudy = (id: string) => caseStudies.find((c) => c.id === id);

/** Plain-language one-line answer used for the summary box and search snippet. */
export const caseStudySummary = (c: CaseStudy) =>
  `${c.title}: ${c.products.map((p) => p.name.toLowerCase()).join(", ")} supplied and installed by Tiptop Blinds in ${c.suburb}, Melbourne.`;
