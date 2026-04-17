import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholderClassName?: string;
  onClick?: () => void;
}

const LazyImage = ({ src, alt, className, placeholderClassName, onClick }: LazyImageProps) => {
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

  return (
    <div ref={imgRef} className={cn("relative overflow-hidden", placeholderClassName)} onClick={onClick}>
      {/* Elegant shimmer placeholder */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%] transition-opacity duration-700 ease-out",
          isLoaded || hasError ? "opacity-0 pointer-events-none" : "opacity-100 animate-shimmer"
        )}
      />
      
      {/* Actual image - only loads when in view */}
      {isInView && (
        <img
          src={src}
          alt={alt}
          className={cn(
            "block transition-opacity duration-700 ease-out",
            isLoaded ? "opacity-100 animate-ken-burns" : "opacity-0 scale-[1.12]",
            className
          )}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          loading="lazy"
        />
      )}
    </div>
  );
};

export default LazyImage;
