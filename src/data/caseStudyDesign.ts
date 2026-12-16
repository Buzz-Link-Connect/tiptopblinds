/**
 * Which case studies use the new editorial design.
 * Pilot: one page. To switch it on for every case study, set this to "all".
 */
export const EDITORIAL_CASE_STUDIES = [
  "caulfield-north-black-motorised-blockout-roller-blinds",
] as "all" | readonly string[];

export const usesEditorialDesign = (id: string) =>
  EDITORIAL_CASE_STUDIES === "all" || EDITORIAL_CASE_STUDIES.includes(id);
