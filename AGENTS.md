# Architecture
- Keep public loader catalogues and auth clients behind dynamic imports, and booking dialogs behind click-triggered hooks; public initial downloads must not include full articles or closed forms.
- Preserve bearer middleware session/header behaviour through a deferred client import; protected calls must retain authentication without loading it on ordinary public visits.
- Keep duplicate-page destinations in one browser-safe map shared by server redirects and generated links, and recover original HTML posts into the static catalogue with editorial precedence; this avoids redirect hops and client-only articles without rewriting stored content.
- Keep product SEO overrides separate from catalogue copy, and showroom metadata in an explicit shared module; this prevents heading or caption changes from silently changing search descriptions.
- Stage review-only blog articles in the static blog catalogue and local discovery files, not shared database records, so the live site stays unchanged until publishing.
- Keep remote agent tools in `src/lib/mcp/` with OAuth token verification and generated TanStack transport routes; this preserves a separate authenticated boundary without exposing private enquiries.
- Register browser-local read tools in the component owning the visible range links, with shared fail-open telemetry; this keeps tool scope aligned with the screen.
- Validate auth return paths once at the auth route boundary and preserve the canonical result through sign-in and signup; this prevents external redirects and lost consent requests.