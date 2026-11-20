// Final public destinations for the six duplicate pages in SEO batch 2.
export const CONSOLIDATED_URLS: Record<string, string> = {
  "/products/blinds/roman-blinds": "/products/curtains/roman-blinds",
  "/products/curtains/motorised-curtains": "/products/motorisation/motorised-curtains",
  "/products/roof-systems": "/products/outdoor/external-roof-systems",
  "/products/awnings/outdoor-blinds": "/products/outdoor",
  "/products/blinds/venetian-blinds": "/products/blinds/venetian-blinds-melbourne-guide",
  "/blog/plantation-shutters-vs-curtains-a-simple-guide": "/blog/plantation-shutters-vs-curtains",
};

/** Keep generated links direct, including their query strings and anchors. */
export function consolidatedUrl(url: string): string {
  const match = /^(https:\/\/tiptopblinds\.com\.au)?([^?#]*)(.*)$/.exec(url);
  if (!match) return url;
  return `${match[1] ?? ""}${CONSOLIDATED_URLS[match[2]] ?? match[2]}${match[3]}`;
}