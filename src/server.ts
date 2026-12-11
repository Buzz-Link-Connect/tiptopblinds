import "./lib/error-capture";

import { resolveServerRedirect } from "./lib/legacyRedirects";
import { normalizeSchemaHtml } from "./lib/schemaParity.server";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Single-hop canonicalisation for SEO:
//  - http:// and www. requests on the production domain go straight to
//    https://tiptopblinds.com.au in ONE 301 (no chained redirects)
//  - trailing-slash URLs (legacy WordPress style) 301 to the slash-less path
//    instead of the router's default 307, so ranking signal is preserved.
function canonicalRedirect(request: Request): Response | undefined {
  const url = new URL(request.url);
  const host = (request.headers.get("host") ?? url.host).toLowerCase();
  const proto = (request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "")).toLowerCase();
  const isProdDomain = host === "tiptopblinds.com.au" || host === "www.tiptopblinds.com.au";

  // Collapse repeated leading slashes so "//evil.com/" can never become a
  // protocol-relative Location header pointing at another site.
  let pathname = url.pathname.replace(/^\/{2,}/, "/");
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.replace(/\/+$/, "") || "/";
  }

  if (isProdDomain && (proto !== "https" || host.startsWith("www."))) {
    // Resolve legacy targets in the same hop so www/http + legacy = ONE 301.
    const target = resolveServerRedirect(pathname) ?? pathname;
    return Response.redirect(`https://tiptopblinds.com.au${target}${url.search}`, 301);
  }
  // Old WordPress query URLs (/?page_id=471, /?p=12) → clean homepage, one hop.
  if (pathname === "/" && (url.searchParams.has("page_id") || url.searchParams.has("p"))) {
    return new Response(null, { status: 301, headers: { location: "https://tiptopblinds.com.au/" } });
  }
  if (pathname !== url.pathname) {
    // Collapse "legacy path with trailing slash" into ONE 301 to the final target.
    const target = resolveServerRedirect(pathname) ?? pathname;
    return new Response(null, {
      status: 301,
      headers: { location: `${target}${url.search}` },
    });
  }
  // Legacy URLs and retired /service-areas/{suburb}/{product} pages:
  // real HTTP 301 before the app renders anything.
  const target = resolveServerRedirect(pathname);
  if (target && target !== pathname) {
    return new Response(null, {
      status: 301,
      headers: { location: `${target}${url.search}` },
    });
  }
  return undefined;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const canonical = canonicalRedirect(request);
      if (canonical) return canonical;

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      if (normalized.status === 200 && normalized.headers.get("content-type")?.includes("text/html")) {
        const headers = new Headers(normalized.headers);
        headers.delete("content-length");
        return new Response(normalizeSchemaHtml(await normalized.text()), { status: normalized.status, headers });
      }
      return normalized;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
