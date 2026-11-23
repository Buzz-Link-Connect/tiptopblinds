// Full-size photos in /public/images ship with pre-built 640/1024/1600w WebP
// siblings. Serve those instead of the multi-megabyte JPG originals.
const PUBLIC_JPG = /^\/images\/(.+)\.jpe?g$/i;

export function responsivePublicImage(url: string, sizes = "(min-width: 1024px) 50vw, 100vw") {
  const match = PUBLIC_JPG.exec(url);
  if (!match) return { src: url };
  const base = `/images/${match[1]}`;
  return {
    src: `${base}-1024w.webp`,
    srcSet: `${base}-640w.webp 640w, ${base}-1024w.webp 1024w, ${base}-1600w.webp 1600w`,
    sizes,
  };
}
