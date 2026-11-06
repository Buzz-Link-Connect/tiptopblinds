# Architecture
- Keep remote agent tools in `src/lib/mcp/` with OAuth token verification and generated TanStack transport routes; this preserves a separate authenticated boundary without exposing private enquiries.
- Register browser-local read tools in the component owning the visible range links, with shared fail-open telemetry; this keeps tool scope aligned with the screen.
- Validate auth return paths once at the auth route boundary and preserve the canonical result through sign-in and signup; this prevents external redirects and lost consent requests.