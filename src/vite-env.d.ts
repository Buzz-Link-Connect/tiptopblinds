/// <reference types="vite/client" />

declare module '*.mp4' {
  const src: string;
  export default src;
}

interface Window {
  dataLayer: Record<string, unknown>[];
}
