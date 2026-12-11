/**
 * Reusable project case-study template data.
 * To add a project: append one object to `caseStudies` below. Only `id`, `title`,
 * `suburb`, `type`, `products` and at least one of `story`/`challenge`/`solution` are required;
 * every other section is hidden when left out. Use the client's real wording — never invent prices.
 */
import { clientProjects } from "./learningCentre";
import mbHero from "@/assets/projects/marmont-bar/marmont-bar-crown-southbank-exterior.webp.asset.json";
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

export interface CaseStudyProduct {
  name: string;
  href?: string;
  detail?: string;
  brand?: string;
}

export interface CaseStudyMedia {
  src: string;
  alt: string;
  kind?: "image" | "video";
  poster?: string;
}

export interface CaseStudySection {
  title: string;
  paragraphs: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  suburb: string;
  /** Street, venue or precinct, shown only when the client is happy to publish it. */
  address?: string;
  postcode?: string;
  type: "Residential" | "Commercial" | "Hospitality";
  completed?: string;
  /** ISO month or date for structured data, for example 2024-12. */
  completedDate?: string;
  client?: string;
  builder?: string;
  architect?: string;
  /** What they needed. */
  challenge?: string[];
  /** What we did. */
  solution?: string[];
  /** Extra descriptive sections within the solution. */
  sections?: CaseStudySection[];
  /** Full write-up when it isn't split into needs / solution. */
  story?: string[];
  products: CaseStudyProduct[];
  /** e.g. "$4,800 installed" — only when the client or office supplied it. */
  price?: string;
  priceNote?: string;
  result?: string;
  testimonial?: { quote: string; name: string };
  media?: CaseStudyMedia[];
  /** Direct answer used in the visible summary and as the default search description. */
  summary?: string;
  seoTitle?: string;
  seoDescription?: string;
  ctaTitle?: string;
  ctaText?: string;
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
    { src: mbHero.url, alt: "Marmont Bar at Crown Southbank, with its signage above the bar and the Melbourne skyline reflected in the glazing" },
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

/** Full client-supplied details that extend the short Learning Centre entries. */
const projectOverrides: Record<string, Partial<CaseStudy>> = {
  "marmont-bar-crown": {
    address: "Marmont, Crown Melbourne",
    postcode: "3006",
    client: "Otto Constructions",
    completed: "December 2024",
    completedDate: "2024-12",
    summary: "Marmont Bar at Crown Melbourne in Southbank has custom motorised roller blinds by Tiptop Blinds, with Textyle Jersey Light Filtering fabric, Somfy motors and commercial-grade parts for window drops over 4 metres.",
    seoTitle: "Marmont Bar Roller Blinds | Crown Melbourne | Tiptop Blinds",
    seoDescription: "Custom motorised roller blinds at Marmont Bar, Crown Melbourne. Textyle light-filtering fabric, Somfy motors and solutions for windows over 4 metres high.",
    challenge: [
      "Located along the Crown Riverwalk in Melbourne’s prestigious Crown precinct, Marmont is a vibrant Californian-inspired restaurant and bar with spectacular views of the Yarra River and Melbourne’s city skyline. Designed to transition from relaxed daytime dining to a sophisticated nightlife destination, the venue required a window furnishing solution that complemented its striking interiors while providing effective light control throughout the day.",
    ],
    sections: [
      {
        title: "Light Filtering Roller Blinds",
        paragraphs: [
          "Tiptop Blinds manufactured and installed custom-made roller blinds using Textyle’s Jersey Light Filtering fabric in the colour Organic. The soft, neutral fabric beautifully complements the restaurant’s interior palette, gently diffusing natural light and reducing glare while maintaining the open, airy atmosphere of the space.",
          "Anodised aluminium base rails provide a refined, contemporary finish, complementing the commercial interiors without detracting from the architectural features.",
        ],
      },
      {
        title: "Specialised Solutions for Extra-High Windows",
        paragraphs: [
          "With impressive window heights exceeding 4 metres, this project required specialised commercial-grade roller blind tubes and motors to accommodate the generous fabric drops and ensure smooth, reliable operation.",
          "Manufactured to suit the scale of the windows, the roller blinds integrate seamlessly into the venue’s interiors, demonstrating Tiptop Blinds’ expertise in large-scale commercial window furnishings.",
        ],
      },
      {
        title: "Effortless Control with Somfy Motorisation",
        paragraphs: [
          "The roller blinds were fitted with Somfy motors, allowing restaurant staff to effortlessly adjust the blinds at the touch of a button as lighting conditions change throughout the day.",
          "Whether creating a comfortable environment for daytime dining or setting the atmosphere for evening service, motorisation provides a practical and convenient solution for this busy hospitality venue.",
        ],
      },
    ],
    products: [
      {
        name: "Motorised Roller Blinds",
        href: "/products/blinds/roller-blinds",
        detail: "Custom-made with Textyle’s Jersey Light Filtering fabric in Organic, commercial-grade tubes for drops over 4 metres, and anodised aluminium base rails.",
      },
      {
        name: "Somfy Motorisation",
        href: "/motorisation",
        brand: "Somfy",
        detail: "Push-button control lets restaurant staff adjust the blinds as the light changes from daytime dining to evening service.",
      },
    ],
    result: "The finished project is a spectacular example of how thoughtfully specified window furnishings can enhance both the aesthetics and functionality of a commercial space.",
    ctaTitle: "Planning a restaurant, hotel or commercial space?",
    ctaText: "Contact the Tiptop Blinds team to discuss a custom window furnishing solution for your next project. Book a free measure and quote, or visit our Clayton showroom to see our products working.",
  },
};

export const caseStudies: CaseStudy[] = clientProjects.map((p) => {
  const [suburb, ...rest] = p.location.split(" · ");
  const base: CaseStudy = {
    id: p.id,
    title: p.name,
    suburb,
    builder: rest.length ? rest.join(" · ") : undefined,
    type: (p.type as CaseStudy["type"]) ?? "Residential",
    story: [p.story],
    products: p.products.map((name) => ({ name, href: linkForProduct(name) })),
    media: projectMedia[p.id],
  };
  const override = projectOverrides[p.id];
  if (!override) return base;
  // Detailed case studies use challenge / sections instead of the short story.
  delete base.story;
  return { ...base, ...override };
});

export const findCaseStudy = (id: string) => caseStudies.find((c) => c.id === id);

/** Plain-language one-line answer used for the summary box and search snippet. */
export const caseStudySummary = (c: CaseStudy) =>
  c.summary ?? `${c.title}: ${c.products.map((p) => p.name.toLowerCase()).join(", ")} supplied and installed by Tiptop Blinds in ${c.suburb}, Melbourne.`;
