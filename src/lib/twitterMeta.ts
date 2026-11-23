import type { AnyRoute, AnyRouteMatch } from "@tanstack/react-router";

/** Mirror each route's own Open Graph copy, never the homepage fallback. */
export function mirrorTwitterMeta(meta: NonNullable<AnyRouteMatch["meta"]>): NonNullable<AnyRouteMatch["meta"]> {
  const title = [...meta].reverse().find((tag) => tag?.property === "og:title")?.content;
  const description = [...meta].reverse().find((tag) => tag?.property === "og:description")?.content;
  return [
    ...meta.filter((tag) => tag?.name !== "twitter:title" && tag?.name !== "twitter:description"),
    ...(title ? [{ name: "twitter:title", content: title }] : []),
    ...(description ? [{ name: "twitter:description", content: description }] : []),
  ];
}

const registeredRoutes = new WeakSet<AnyRoute>();

/** Apply before router creation, including dynamic loader-backed article heads. */
export function registerTwitterHeads(route: AnyRoute): void {
  if (registeredRoutes.has(route)) return;
  registeredRoutes.add(route);
  const head = route.options.head;
  if (head) {
    route.options.head = async (context) => {
      const result = await head(context);
      return { ...result, meta: mirrorTwitterMeta(result.meta ?? []) };
    };
  }
  if (Array.isArray(route.children)) {
    for (const child of route.children) registerTwitterHeads(child);
  }
}

/** Legacy page effects can update OG copy after hydration; keep Twitter in sync. */
export function syncTwitterDocument(): void {
  for (const key of ["title", "description"]) {
    const content = document.head.querySelector(`meta[property="og:${key}"]`)?.getAttribute("content");
    if (!content) continue;
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="twitter:${key}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = `twitter:${key}`;
      document.head.appendChild(tag);
    }
    if (tag.content !== content) tag.content = content;
  }
}