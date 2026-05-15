// Helper to update document head meta tags for per-page SEO/social previews.
// Returns a cleanup function that restores the previous values.

type MetaSelector = { selector: string; attr: "name" | "property"; key: string };

function ensureMeta(sel: MetaSelector): HTMLMetaElement {
  let el = document.head.querySelector<HTMLMetaElement>(sel.selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(sel.attr, sel.key);
    document.head.appendChild(el);
  }
  return el;
}

function ensureLink(rel: string): HTMLLinkElement {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  return el;
}

export interface SeoMetaInput {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  ogType?: "website" | "article" | "product" | string;
  ogImage?: string;
}

export function applySeoMeta(input: SeoMetaInput): () => void {
  const prev: Record<string, string | null> = {};
  const setMeta = (sel: MetaSelector, value?: string) => {
    if (value == null) return;
    const el = ensureMeta(sel);
    prev[sel.key] = el.getAttribute("content");
    el.setAttribute("content", value);
  };

  const prevTitle = document.title;
  if (input.title) document.title = input.title;

  setMeta({ selector: 'meta[name="description"]', attr: "name", key: "description" }, input.description);
  setMeta({ selector: 'meta[property="og:title"]', attr: "property", key: "og:title" }, input.ogTitle ?? input.title);
  setMeta({ selector: 'meta[property="og:description"]', attr: "property", key: "og:description" }, input.ogDescription ?? input.description);
  setMeta({ selector: 'meta[property="og:url"]', attr: "property", key: "og:url" }, input.ogUrl ?? input.canonicalUrl);
  setMeta({ selector: 'meta[property="og:type"]', attr: "property", key: "og:type" }, input.ogType);
  setMeta({ selector: 'meta[property="og:image"]', attr: "property", key: "og:image" }, input.ogImage);
  setMeta({ selector: 'meta[name="twitter:title"]', attr: "name", key: "twitter:title" }, input.ogTitle ?? input.title);
  setMeta({ selector: 'meta[name="twitter:description"]', attr: "name", key: "twitter:description" }, input.ogDescription ?? input.description);
  setMeta({ selector: 'meta[name="twitter:image"]', attr: "name", key: "twitter:image" }, input.ogImage);

  let prevCanonical: string | null = null;
  if (input.canonicalUrl) {
    const link = ensureLink("canonical");
    prevCanonical = link.getAttribute("href");
    link.setAttribute("href", input.canonicalUrl);
  }

  return () => {
    document.title = prevTitle;
    Object.entries(prev).forEach(([key, value]) => {
      const el = document.head.querySelector<HTMLMetaElement>(
        `meta[property="${key}"], meta[name="${key}"]`
      );
      if (el && value != null) el.setAttribute("content", value);
    });
    if (input.canonicalUrl && prevCanonical != null) {
      const link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (link) link.setAttribute("href", prevCanonical);
    }
  };
}
