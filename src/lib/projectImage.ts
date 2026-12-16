// Listing photos under /public/projects ship with pre-built 640/1024/1600w WebP
// siblings; CDN assets are already a single optimised WebP and pass through.
const PUBLIC_PROJECT_JPG = /^(\/projects\/.+)\.jpe?g$/i;

export function projectImage(url: string, sizes: string): { src: string; srcSet?: string; sizes?: string } {
  const match = PUBLIC_PROJECT_JPG.exec(url);
  if (!match) return { src: url };
  const base = match[1];
  return {
    src: `${base}-1024w.webp`,
    srcSet: `${base}-640w.webp 640w, ${base}-1024w.webp 1024w, ${base}-1600w.webp 1600w`,
    sizes,
  };
}
