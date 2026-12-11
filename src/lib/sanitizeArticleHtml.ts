import sanitizeHtml from "sanitize-html";

// Strips scripts, event handlers and javascript: URLs from stored article HTML
// while keeping normal editorial markup, images, tables and video embeds.
export function sanitizeArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "img", "picture", "source", "figure", "figcaption", "iframe", "video", "details", "summary", "span", "section", "h1", "h2",
    ],
    allowedAttributes: {
      "*": ["class", "id", "style", "aria-*", "data-*", "role", "title"],
      a: ["href", "name", "target", "rel"],
      img: ["src", "srcset", "sizes", "alt", "width", "height", "loading", "decoding"],
      source: ["src", "srcset", "type", "media", "sizes"],
      iframe: ["src", "width", "height", "allow", "allowfullscreen", "frameborder", "loading"],
      video: ["src", "poster", "controls", "muted", "loop", "playsinline", "autoplay", "width", "height"],
      details: ["open"],
      td: ["colspan", "rowspan"], th: ["colspan", "rowspan", "scope"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedIframeHostnames: ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"],
  });
}
