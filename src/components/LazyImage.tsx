import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { ResponsivePicture } from "@/components/ResponsiveImage";

interface LazyImageProps {
  /**
   * Either a string URL (public path, vite-bundled import, or external URL)
   * OR a `vite-imagetools` Picture object from `import x from './x.jpg?responsive'`.
   */
  src: string | ResponsivePicture;
  alt: string;
  className?: string;
  placeholderClassName?: string;
  onClick?: () => void;
  /** Sizes attribute for the responsive `<source>`. Defaults to '100vw'. */
  sizes?: string;
  /**
   * Width breakpoints used to construct a srcSet for `/public` images that
   * have pre-generated `-Nw.webp` siblings. Defaults to [640, 1024, 1600].
   */
  widths?: number[];
  width?: number;
  height?: number;
}

const DEFAULT_WIDTHS = [640, 1024, 1600];

/**
 * Build a WebP srcSet for a `/public` image whose responsive WebP siblings have
 * been pre-generated as `<basename>-<width>w.webp` (see scripts/build-blog-webp).
 * Returns null when the URL doesn't qualify (external, data:, no extension).
 */
// Only directories where we actually pre-generate `-Nw.webp` siblings
// (see scripts/build-blog-webp). Other /public images (e.g. /gallery/*,
// /projects/*) do NOT have these variants — synthesising URLs for them
// causes the dev server to return the SPA HTML fallback with status 200,
// which silently breaks <picture> rendering. Add prefixes here when you
// add a build step that emits the responsive WebP siblings.
// Only include prefixes whose `-Nw.webp` siblings have actually been pre-generated.
// Subpaths in EXCLUDES skip the responsive srcSet — browsers do NOT fall back to
// <img> when a matched <source> 404s, so referencing non-existent variants
// silently breaks images.
const RESPONSIVE_WEBP_PREFIXES = ["/blog/"];
const RESPONSIVE_WEBP_EXCLUDES = ["/blog/curtain-images/"];

const buildPublicWebpSrcSet = (src: string, widths: number[]): string | null => {
  if (!src.startsWith("/")) return null;
  if (!RESPONSIVE_WEBP_PREFIXES.some((prefix) => src.startsWith(prefix))) return null;
  if (RESPONSIVE_WEBP_EXCLUDES.some((prefix) => src.startsWith(prefix))) return null;
  if (!/\.(jpe?g|png|webp)$/i.test(src)) return null;
  const base = src.replace(/\.(jpe?g|png|webp)$/i, "");
  return widths.map((w) => `${base}-${w}w.webp ${w}w`).join(", ");
};

const LazyImage = ({
  src,
  alt,
  className,
  placeholderClassName,
  onClick,
  sizes = "100vw",
  widths = DEFAULT_WIDTHS,
  width,
  height,
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px",
        threshold: 0.01,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Resolve src into either a Picture object or a plain URL.
  const isPicture = typeof src !== "string";
  const fallbackSrc = isPicture ? src.img.src : src;
  const pictureSources = isPicture ? Object.entries(src.sources) : null;
  const publicWebpSrcSet =
    !isPicture && typeof src === "string" ? buildPublicWebpSrcSet(src, widths) : null;

  return (
    <div
      ref={imgRef}
      className={cn("relative overflow-hidden", placeholderClassName)}
      onClick={onClick}
    >
      {/* Elegant shimmer placeholder */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%] transition-opacity duration-700 ease-out",
          isLoaded || hasError ? "opacity-0 pointer-events-none" : "opacity-100 animate-shimmer"
        )}
      />

      {/* Actual image - only loads when in view */}
      {isInView && (
        <picture>
          {pictureSources?.map(([type, srcSet]) => (
            <source key={type} type={`image/${type}`} sizes={sizes} srcSet={srcSet} />
          ))}
          {publicWebpSrcSet && (
            <source type="image/webp" sizes={sizes} srcSet={publicWebpSrcSet} />
          )}
          <img
            src={fallbackSrc}
            width={isPicture ? src.img.w : width}
            height={isPicture ? src.img.h : height}
            alt={alt}
            className={cn(
              "block transition-opacity duration-700 ease-out",
              isLoaded ? "opacity-100 animate-ken-burns" : "opacity-0 scale-[1.12]",
              className
            )}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            loading="lazy"
            decoding="async"
          />
        </picture>
      )}
    </div>
  );
};

export default LazyImage;
