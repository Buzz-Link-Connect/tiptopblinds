export const ROLLER_QUOTE_URL = "/products/blinds/roller-blinds#roller-quote";

export function isRollerGuide(post: { title: string; slug: string }): boolean {
  return /roller blinds?/i.test(post.title) || [
    "do-motorised-blinds-need-power-points",
    "can-motorised-blinds-save-on-heating-cooling-bills",
    "are-motorised-blinds-curtains-worth-it",
  ].includes(post.slug);
}

export function isRollerProject(text: string): boolean {
  return /roller blinds?|rollers/i.test(text);
}