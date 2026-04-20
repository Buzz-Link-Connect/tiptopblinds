import { CSSProperties, ImgHTMLAttributes } from "react";

/**
 * Picture object produced by `vite-imagetools` when an asset is imported with
 * `?responsive`, e.g.:
 *
 *   import hero from "@/assets/hero.jpg?responsive";
 *   <ResponsiveImage picture={hero} alt="..." sizes="100vw" />
 */
export type ResponsivePicture = {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
};

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  /** Picture object from `import x from './path.jpg?responsive'`. */
  picture?: ResponsivePicture;
  /**
   * Manual fallback for `/public` images. Provide `src` and we'll build a
   * srcSet from `${src.replace('.jpg','-Nw.webp')}` for N in [640, 1024, 1600].
   * Useful for already-pre-generated `/public/blog/*-{640,1024,1600}w.webp`.
   */
  src?: string;
  /** Sizes attribute. Defaults to '100vw'. */
  sizes?: string;
  /** Wrapper figure className (the <img> uses `className` from rest). */
  wrapperClassName?: string;
  wrapperStyle?: CSSProperties;
};

/**
 * Universal responsive image. Prefers a `vite-imagetools` Picture object when
 * provided. Falls back to a `/public` image with manually pre-generated
 * `-640w.webp / -1024w.webp / -1600w.webp` siblings.
 */
const ResponsiveImage = ({
  picture,
  src,
  alt,
  sizes = "100vw",
  className,
  wrapperClassName,
  wrapperStyle,
  loading = "lazy",
  decoding = "async",
  width,
  height,
  ...rest
}: Props) => {
  // Branch 1 — vite-imagetools Picture object
  if (picture) {
    const sourceEntries = Object.entries(picture.sources);
    return (
      <picture className={wrapperClassName} style={wrapperStyle}>
        {sourceEntries.map(([type, srcSet]) => (
          <source key={type} type={`image/${type}`} sizes={sizes} srcSet={srcSet} />
        ))}
        <img
          src={picture.img.src}
          width={width ?? picture.img.w}
          height={height ?? picture.img.h}
          alt={alt}
          loading={loading}
          decoding={decoding}
          className={className}
          {...rest}
        />
      </picture>
    );
  }

  // Branch 2 — pre-generated /public WebP siblings
  // Branch 2 — pre-generated /public WebP siblings (only for known prefixes
  // where we actually emit `-Nw.webp` variants, e.g. /blog/*). For other
  // /public images the dev server returns the SPA HTML at status 200, which
  // silently breaks <picture>.
  if (src) {
    const RESPONSIVE_WEBP_PREFIXES = ["/blog/"];
    const isLocalImg =
      /\.(jpg|jpeg|png|webp)$/i.test(src) &&
      RESPONSIVE_WEBP_PREFIXES.some((prefix) => src.startsWith(prefix));
    const base = src.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    const webpSrcSet = isLocalImg
      ? [640, 1024, 1600].map((w) => `${base}-${w}w.webp ${w}w`).join(", ")
      : null;

    return (
      <picture className={wrapperClassName} style={wrapperStyle}>
        {webpSrcSet && <source type="image/webp" sizes={sizes} srcSet={webpSrcSet} />}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          className={className}
          {...rest}
        />
      </picture>
    );
  }

  return null;
};

export default ResponsiveImage;
