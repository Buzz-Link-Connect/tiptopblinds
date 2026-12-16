/**
 * Roller blind case studies grouped by type and by suburb.
 * Everything here is derived from the published case studies: a new roller
 * blind project appears on the matching product pages automatically, and a
 * suburb page exists only while that suburb has a real roller blind project.
 */
import { caseStudies, caseStudyProductCategories, caseStudyShowcase, type CaseStudy } from "./projectCaseStudies";
import { getAllSuburbs, getSuburbBySlug } from "./serviceAreas";

export type RollerType =
  | "blockout" | "sunscreen" | "light-filtering" | "double" | "motorised" | "chain-operated"
  | "cassette" | "linked" | "hardwired" | "battery" | "recessed-pelmet" | "high-window";

/** One product tag per roller blind type, so every project is tagged the same way. */
export const ROLLER_TYPE_TAGS: Record<RollerType, string> = {
  blockout: "blockout",
  sunscreen: "sunscreen",
  "light-filtering": "light-filtering",
  double: "double-roller-blinds",
  motorised: "motorised-roller-blinds",
  "chain-operated": "chain-operated",
  cassette: "cassette",
  linked: "linked-blinds",
  hardwired: "hardwired",
  battery: "battery",
  "recessed-pelmet": "recessed-pelmets",
  "high-window": "high-windows",
};

export const ROLLER_TYPE_LABELS: Record<RollerType, string> = {
  blockout: "Blockout",
  sunscreen: "Sunscreen",
  "light-filtering": "Light-filtering",
  double: "Double",
  motorised: "Motorised",
  "chain-operated": "Chain-operated",
  cassette: "Cassette",
  linked: "Linked",
  hardwired: "Hardwired",
  battery: "Battery motor",
  "recessed-pelmet": "Recessed pelmet",
  "high-window": "High window",
};

const isRollerProject = (project: CaseStudy) => caseStudyProductCategories(project).includes("roller-blinds");

/** Featured projects lead; otherwise the case-study order is kept. */
export const rollerProjects: CaseStudy[] = caseStudies
  .filter(isRollerProject)
  .map((project, index) => ({ project, index }))
  .sort((a, b) => Number(caseStudyShowcase(b.project) === "featured") - Number(caseStudyShowcase(a.project) === "featured") || a.index - b.index)
  .map(({ project }) => project);

export const rollerTypesOf = (project: CaseStudy): RollerType[] =>
  (Object.keys(ROLLER_TYPE_TAGS) as RollerType[]).filter((type) => project.productTags?.includes(ROLLER_TYPE_TAGS[type]));

export const rollerProjectsOfTypes = (types: readonly RollerType[]): CaseStudy[] =>
  rollerProjects.filter((project) => rollerTypesOf(project).some((type) => types.includes(type)));

/** Type pages never show an empty block: without a match they show every roller blind project. */
export function rollerProjectsForPage(types?: readonly RollerType[]): { projects: CaseStudy[]; matched: boolean } {
  const matches = types?.length ? rollerProjectsOfTypes(types) : [];
  return matches.length ? { projects: matches, matched: true } : { projects: rollerProjects, matched: false };
}

export const ROLLER_TYPE_PAGES = [
  { name: "Roller Blinds", href: "/products/blinds/roller-blinds", note: "Custom-made roller blinds in blockout, sunscreen and light-filtering fabrics, manual or motorised." },
  { name: "Blockout Roller Blinds", href: "/products/blinds/blockout-blinds", note: "Room darkening and night-time privacy for bedrooms and media rooms." },
  { name: "Sunscreen Roller Blinds", href: "/products/blinds/sheer-roller-blinds", note: "Cut sun, heat and glare by day while keeping the view outside." },
  { name: "Double Roller Blinds", href: "/products/blinds/double-roller-blinds", note: "Two blinds on one bracket: sunscreen by day, blockout by night." },
  { name: "Motorised Roller Blinds", href: "/products/motorisation/motorised-roller-blinds", note: "Hardwired or rechargeable battery motors, for new blinds or fitted to the blinds you already have." },
  { name: "Skylight Blinds", href: "/products/blinds/skylight-blinds", note: "Made-to-measure blinds for skylights and roof windows." },
] as const;

export const suburbSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Short, factual introductions written only from each suburb's published case studies. */
const ROLLER_SUBURB_INTROS: Record<string, string[]> = {
  "caulfield-north": [
    "Tiptop Blinds has fitted roller blinds in two architectural homes in Caulfield North.",
    "In a new build designed by Teal Architects, the bedrooms have chain-operated double roller blinds, with Shaw Linesque Almond blockout in front and Gracetech White sunscreen behind. Motorised roller blinds sit behind sheer curtains in the sitting room and family meals area.",
    "In the second home, black motorised blockout roller blinds in Texstyle Cascata, colour Corvo, run on hardwired Acmeda motors and retract into recessed pelmets.",
  ],
  "glen-iris": [
    "In Glen Iris, Tiptop Blinds made and installed custom blockout roller blinds for an early learning centre.",
    "The blinds are Shaw Vibe Blockout in Orient. The dark colour complements the black window frames, and educators adjust the natural light through the day for learning, play and rest.",
  ],
  elsternwick: [
    "In Elsternwick, Tiptop Blinds installed hardwired motorised blockout roller blinds in a renovated Victorian heritage home.",
    "The blinds cover a north-west-facing extension overlooking the pool. They are made in Basford Brands Bond, colour Linen, with drops over 3 metres, and are linked across the large glazing. They keep out heat and glare, then disappear when raised to keep the pool view open.",
  ],
  "balwyn-north": [
    "In Balwyn North, Tiptop Blinds installed custom motorised roller blinds throughout a home designed by Karavasil Architects and built by Story Built.",
    "The blinds use Shaw Linesque Light Filtering fabric in Owl. They sit inside recessed pelmets, so they disappear completely when raised.",
  ],
  southbank: [
    "In Southbank, Tiptop Blinds made custom motorised roller blinds for Marmont Bar at Crown Melbourne.",
    "The blinds use Textyle Jersey Light Filtering fabric with Somfy motors, and commercial-grade parts for window drops over 4 metres.",
  ],
  cremorne: [
    "In Cremorne, Tiptop Blinds installed fully motorised double roller blinds at Inscape's new offices.",
    "Charcoal sunscreen blinds sit in front of charcoal blockout blinds. They are linked across the wall-to-wall, floor-to-ceiling glazing with no chains between them, so staff can move between skyline views and room darkening at the touch of a button.",
  ],
  ravenhall: [
    "In Ravenhall, Tiptop Blinds installed motorised sunscreen roller blinds for a Qanstruct office.",
    "The blinds are Textyle Vivid Shade in Charcoal. The dark mesh cuts sun, heat and glare while keeping clear views outside. The blinds above a staircase are hardwired, so they never need recharging.",
  ],
};

/** Older whole-home project pages in the same suburb that also include roller blinds. */
const ROLLER_SUBURB_MORE: Record<string, { title: string; href: string; note: string }[]> = {
  "caulfield-north": [{
    title: "Caulfield North whole-home project",
    href: "/projects/caulfield-north",
    note: "Motorised roller blinds on highlight windows above the void, and a light-filtering roller blind in the master ensuite.",
  }],
  "glen-iris": [{
    title: "Glen Iris whole-home project",
    href: "/projects/glen-iris",
    note: "A custom Thomas Archer home in Glen Iris with motorised sheers, blockout roller blinds, and PVC plantation shutters throughout.",
  }],
};

export interface RollerSuburbPage {
  slug: string;
  name: string;
  postcode?: string;
  path: string;
  title: string;
  description: string;
  intro: string[];
  projects: CaseStudy[];
  moreProjects: { title: string; href: string; note: string }[];
  faqs: { q: string; a: string }[];
}

const titleFor = (name: string) =>
  [`Roller Blinds ${name} | Custom & Motorised | Tiptop Blinds`, `Custom Roller Blinds ${name} | Tiptop Blinds`, `Roller Blinds ${name} | Tiptop Blinds`]
    .find((title) => title.length <= 60) ?? `Roller Blinds ${name} | Tiptop Blinds`;

const descriptionFor = (name: string, count: number) =>
  [
    `Custom roller blinds in ${name}: blockout, sunscreen, double and motorised. See ${count === 1 ? "our local project" : `our ${count} local projects`} and book a free measure & quote.`,
    `Custom roller blinds in ${name}: blockout, sunscreen, double and motorised. See our local work and book a free measure & quote.`,
  ].find((description) => description.length <= 155) ?? `Custom and motorised roller blinds in ${name}. Free measure & quote.`;


function faqsFor(name: string, projects: CaseStudy[]): RollerSuburbPage["faqs"] {
  const types = [...new Set(projects.flatMap(rollerTypesOf))]
    .filter((type) => ["blockout", "sunscreen", "light-filtering", "double", "motorised", "chain-operated"].includes(type))
    .map((type) => ROLLER_TYPE_LABELS[type].toLowerCase());
  return [
    {
      q: `What roller blinds has Tiptop Blinds installed in ${name}?`,
      a: projects.map((project) => project.summary).filter(Boolean).join(" "),
    },
    {
      q: `Which types of roller blinds can I get in ${name}?`,
      a: `Tiptop Blinds makes blockout, sunscreen, light-filtering, double and motorised roller blinds, plus skylight blinds. Every blind is made to measure in our Clayton factory.${types.length ? ` Our ${name} work so far includes ${types.join(", ")} roller blinds.` : ""}`,
    },
    {
      q: `Can roller blinds in ${name} be motorised?`,
      a: "Yes. Hardwired motors connect to the home's electrical system and suit new builds and renovations. Battery-operated motors are wireless and are recharged every 4–6 months depending on usage. We can also retrofit motors into existing roller blinds.",
    },
    {
      q: `Is the measure and quote free in ${name}?`,
      a: "Yes. The measure is free and there is no obligation. Every project is measured and quoted individually, at your place or at our Clayton showroom.",
    },
    {
      q: "How long do custom roller blinds take?",
      a: "From the free in-home measure to install is usually 2–4 weeks. The blinds are made in our Clayton factory and come with a 5-year warranty.",
    },
  ];
}

/** Suburbs with a roller blind case study and no general suburb page. */
export const rollerSuburbPages: RollerSuburbPage[] = Object.entries(ROLLER_SUBURB_INTROS).flatMap(([slug, intro]) => {
  const projects = rollerProjects.filter((project) => suburbSlug(project.suburb) === slug);
  const first = projects[0];
  if (!first || getSuburbBySlug(slug)) return [];
  const postcode = projects.find((project) => project.postcode)?.postcode;
  return [{
    slug,
    name: first.suburb,
    ...(postcode ? { postcode } : {}),
    path: `/service-areas/${slug}`,
    title: titleFor(first.suburb),
    description: descriptionFor(first.suburb, projects.length),
    intro,
    projects,
    moreProjects: ROLLER_SUBURB_MORE[slug] ?? [],
    faqs: faqsFor(first.suburb, projects),
  }];
});

export const getRollerSuburbPage = (slug: string) => rollerSuburbPages.find((page) => page.slug === slug);

/** Every suburb with a roller blind project and a page to send visitors to. */
export const rollerProjectSuburbs: { name: string; path: string; projects: CaseStudy[]; rollerPage: boolean }[] = (() => {
  const groups = new Map<string, CaseStudy[]>();
  for (const project of rollerProjects) groups.set(project.suburb, [...(groups.get(project.suburb) ?? []), project]);
  const hubSlugs = new Set(getAllSuburbs().map((suburb) => suburb.slug));
  return [...groups.entries()].flatMap(([name, projects]) => {
    const slug = suburbSlug(name);
    const rollerPage = Boolean(getRollerSuburbPage(slug));
    if (!rollerPage && !hubSlugs.has(slug)) return [];
    return [{ name, path: `/service-areas/${slug}`, projects, rollerPage }];
  }).sort((a, b) => a.name.localeCompare(b.name));
})();

