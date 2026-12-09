/**
 * Reusable project case-study template data.
 * To add a project: append one object to `caseStudies` below. Only `id`, `title`,
 * `suburb`, `type`, `products` and at least one of `story`/`challenge`/`solution` are required;
 * every other section is hidden when left out. Use the client's real wording — never invent prices.
 */
import { clientProjects } from "./learningCentre";
import mb0 from "@/assets/projects/marmont-bar/marmont-bar-crown-motorised-roller-blinds.webp.asset.json";
import mb1 from "@/assets/projects/marmont-bar/marmont-bar-southbank-extra-high-roller-blinds.webp.asset.json";
import mb2 from "@/assets/projects/marmont-bar/marmont-bar-crown-casino-window-blinds.webp.asset.json";
import mb3 from "@/assets/projects/marmont-bar/marmont-bar-roller-blind-installation.webp.asset.json";
import mb4 from "@/assets/projects/marmont-bar/marmont-bar-motorised-blinds-floor-to-ceiling.webp.asset.json";
import mbv1 from "@/assets/projects/marmont-bar/marmont-bar-video-1.mp4.asset.json";
import mbp1 from "@/assets/projects/marmont-bar/marmont-bar-video-1-poster.webp.asset.json";
import mbv2 from "@/assets/projects/marmont-bar/marmont-bar-video-2.mp4.asset.json";
import mbp2 from "@/assets/projects/marmont-bar/marmont-bar-video-2-poster.webp.asset.json";
import mbv3 from "@/assets/projects/marmont-bar/marmont-bar-video-3.mp4.asset.json";
import mbp3 from "@/assets/projects/marmont-bar/marmont-bar-video-3-poster.webp.asset.json";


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

const projectMedia: Record<string, CaseStudyMedia[]> = {
  "marmont-bar-crown": [
    { src: mb0.url, alt: "Extra-high motorised roller blinds lowered across the bar windows at Marmont Bar, Crown Southbank" },
    { src: mb1.url, alt: "Roller blinds over four-metre glazing at Marmont Bar, Southbank" },
    { src: mb2.url, alt: "Motorised roller blinds framing the Crown Casino view from Marmont Bar" },
    { src: mb3.url, alt: "Tiptop Blinds installing tall roller blinds at Marmont Bar from a ladder" },
    { src: mb4.url, alt: "Floor-to-ceiling motorised roller blinds beside the glazing at Marmont Bar" },
    { kind: "video", src: mbv1.url, poster: mbp1.url, alt: "Motorised roller blinds rising at Marmont Bar, Crown Southbank" },
    { kind: "video", src: mbv2.url, poster: mbp2.url, alt: "Installing extra-high roller blinds at Marmont Bar" },
    { kind: "video", src: mbv3.url, poster: mbp3.url, alt: "Tall roller blinds being fitted above the Marmont Bar windows" },
  ],
};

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
    media: projectMedia[p.id],
  };
});

export const findCaseStudy = (id: string) => caseStudies.find((c) => c.id === id);

/** Plain-language one-line answer used for the summary box and search snippet. */
export const caseStudySummary = (c: CaseStudy) =>
  `${c.title}: ${c.products.map((p) => p.name.toLowerCase()).join(", ")} supplied and installed by Tiptop Blinds in ${c.suburb}, Melbourne.`;
