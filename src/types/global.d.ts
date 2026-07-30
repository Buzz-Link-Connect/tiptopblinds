// Global ambient types carried over from the Classic app.
// window.dataLayer is populated by the GTM bootstrap in src/routes/__root.tsx.
declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export {};
