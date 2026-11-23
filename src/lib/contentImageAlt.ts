/** Use supplied captions first; otherwise describe the existing asset filename. */
export function contentImageAlt(src: string, product: string, caption?: string): string {
  if (caption?.trim()) return caption.replace(/\s*[•|]\s*/g, ", ").replace(/\s+/g, " ").trim();
  const name = decodeURIComponent(src.split("?")[0]?.split("/").pop() || "")
    .replace(/\.[^.]+$/, "")
    .replace(/-[A-Za-z0-9_]{8}$/, "")
    .replace(/(?:^|[-_])(new|mobile|desktop|\d+w)(?=[-_]|$)/g, "")
    .replace(/[-_]+/g, " ").trim();
  return name ? `${product}, ${name}` : product;
}