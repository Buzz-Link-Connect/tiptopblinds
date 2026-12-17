import { mediaSize } from "@/data/caseStudyMediaSizes";

/** A hero photo runs edge to edge only when it is landscape and at least this wide. */
export const FULL_BLEED_MIN_WIDTH = 1400;

/**
 * "full" stretches the photo across the page; "split" keeps portrait or
 * smaller photos in half the width on large screens so they stay sharp.
 */
export function caseStudyHeroLayout(src: string | undefined): "full" | "split" {
  const size = src ? mediaSize(src) : undefined;
  if (!size) return "split";
  const [width, height] = size;
  return width > height && width >= FULL_BLEED_MIN_WIDTH ? "full" : "split";
}

/** Fewer than this many leftover photos or clips sit in the story instead of a gallery. */
export const GALLERY_MIN_ITEMS = 3;

/**
 * Splits everything after the hero into photos placed through the story and a gallery.
 * The gallery only appears with three or more items; otherwise every item joins the story.
 */
export function splitCaseStudyMedia<T extends { kind?: "image" | "video" }>(rest: T[], storySlots: number): { inline: T[]; gallery: T[] } {
  if (rest.length < GALLERY_MIN_ITEMS) return { inline: rest, gallery: [] };
  const photos = rest.filter((item) => item.kind !== "video");
  const take = Math.max(0, Math.min(storySlots, photos.length, rest.length - GALLERY_MIN_ITEMS));
  const inline = photos.slice(0, take);
  return { inline, gallery: rest.filter((item) => !inline.includes(item)) };
}
