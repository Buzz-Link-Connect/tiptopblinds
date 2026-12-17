/**
 * Which case studies use the editorial design. It is now the default for every page.
 * To hold a page back on the earlier design, replace "all" with the list of ids that should use the editorial one.
 */
export const EDITORIAL_CASE_STUDIES = "all" as "all" | readonly string[];

export const usesEditorialDesign = (id: string) =>
  EDITORIAL_CASE_STUDIES === "all" || EDITORIAL_CASE_STUDIES.includes(id);
