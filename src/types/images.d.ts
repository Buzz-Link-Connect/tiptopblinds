// Type declarations for vite-imagetools `?responsive` imports
// (configured in vite.config.ts to emit a <picture> object).
declare module "*?responsive" {
  const picture: {
    sources: Record<string, string>;
    img: { src: string; w: number; h: number };
  };
  export default picture;
}

declare module "*?w=480;800&format=webp&quality=78&as=picture" {
  const picture: {
    sources: Record<string, string>;
    img: { src: string; w: number; h: number };
  };
  export default picture;
}
