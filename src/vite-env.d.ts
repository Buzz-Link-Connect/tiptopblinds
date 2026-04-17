/// <reference types="vite/client" />
/// <reference types="vite-imagetools/client" />

declare module '*.mp4' {
  const src: string;
  export default src;
}

// vite-imagetools: `import img from './x.jpg?responsive'`
// returns a Picture object: { sources: { webp: string }, img: { src: string, w: number, h: number } }
declare module '*?responsive' {
  const value: {
    sources: Record<string, string>;
    img: { src: string; w: number; h: number };
  };
  export default value;
}

interface Window {
  dataLayer: Record<string, unknown>[];
}
