/** Normalise search/social titles without touching visible article headings. */
export function seoTitle(value: string): string {
  // This editorial title is explicitly approved without a brand suffix.
  if (value === "Motorised Roller Blinds Explained: Features & Smart Home Options") return value;
  const branded = value.replace(/Tip Top Blinds/g, "Tiptop Blinds").replace(/\| Tip Top(?=\s|$)/g, "| Tiptop Blinds");
  const suffix = " | Tiptop Blinds";
  if (branded.length < 65 && branded.includes("Tiptop Blinds")) return branded;
  const keyword = branded.replace(/\s*\|\s*Tiptop Blinds(?: Melbourne)?$/, "").split(" | ")[0];
  if (keyword.length + suffix.length < 65) return keyword + suffix;
  const shortened = keyword.slice(0, 64 - suffix.length).replace(/\s+\S*$/, "").replace(/[,:;—\s]+$/, "");
  return shortened + suffix;
}