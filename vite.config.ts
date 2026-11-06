// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";
import { execSync } from "node:child_process";
import { imagetools } from "vite-imagetools";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";

/**
 * Build-time check: enforce that the Skylight Blinds FAQ Accordion and the
 * FAQPage JSON-LD remain in sync (Google rich-result requirement).
 */
const skylightFaqParityCheck = (): Plugin => ({
  name: "skylight-faq-parity-check",
  enforce: "pre",
  buildStart() {
    try {
      execSync("node scripts/check-skylight-faq-parity.mjs", { stdio: "inherit" });
    } catch {
      throw new Error(
        "Skylight FAQ parity check failed — Accordion and FAQPage JSON-LD have drifted. " +
          "See output above.",
      );
    }
  },
});

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      mcpPlugin(),
      skylightFaqParityCheck(),
      imagetools({
        defaultDirectives: (url) => {
          // Apply default responsive transforms when imported with ?responsive
          if (url.searchParams.has("responsive")) {
            return new URLSearchParams({
              format: "webp",
              w: "640;1024;1600",
              quality: "78",
              as: "picture",
            });
          }
          return new URLSearchParams();
        },
      }),
    ],
  },
});
