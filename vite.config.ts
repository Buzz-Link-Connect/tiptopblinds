import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { execSync } from "node:child_process";
import { componentTagger } from "lovable-tagger";
import { imagetools } from "vite-imagetools";

/**
 * Build-time check: enforce that the Skylight Blinds FAQ Accordion and the
 * FAQPage JSON-LD remain in sync (Google rich-result requirement).
 *
 * Runs once when Vite starts (both `dev` and `build`). Fails the build
 * synchronously if `scripts/check-skylight-faq-parity.mjs` exits non-zero.
 */
const skylightFaqParityCheck = (): Plugin => ({
  name: "skylight-faq-parity-check",
  enforce: "pre",
  buildStart() {
    try {
      execSync("node scripts/check-skylight-faq-parity.mjs", { stdio: "inherit" });
    } catch {
      // execSync already piped stderr; just abort the build.
      throw new Error(
        "Skylight FAQ parity check failed — Accordion and FAQPage JSON-LD have drifted. " +
          "See output above.",
      );
    }
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    skylightFaqParityCheck(),
    react(),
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
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
