import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxImage {
  src: string;
  alt: string;
  category?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const Lightbox = ({ images, currentIndex, onClose, onNavigate }: LightboxProps) => {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onNavigate(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        onNavigate(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
      }
    },
    [currentIndex, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    if (currentIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, handleKeyDown]);

  if (currentIndex === null) return null;

  const currentImage = images[currentIndex];

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-xs flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-primary-foreground/80 hover:text-primary-foreground transition-colors z-10"
          aria-label="Close lightbox"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Image counter */}
        <div className="absolute top-6 left-6 text-primary-foreground/80 text-sm font-medium">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Previous button */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors z-10"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-10 h-10" />
        </button>

        {/* Next button */}
        <button
          onClick={goToNext}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors z-10"
          aria-label="Next image"
        >
          <ChevronRight className="w-10 h-10" />
        </button>

        {/* Image */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <picture>
            {currentImage.src.startsWith("/") &&
              !currentImage.src.startsWith("/__l5e/assets-v1/") &&
              !currentImage.src.startsWith("/src/") &&
              !currentImage.src.startsWith("/@") &&
              !currentImage.src.startsWith("/node_modules/") &&
              /\.(jpe?g|png|webp)$/i.test(currentImage.src) && (
                <source
                  type="image/webp"
                  sizes="90vw"
                  srcSet={[640, 1024, 1600]
                    .map((w) => {
                      const base = currentImage.src.replace(/\.(jpe?g|png|webp)$/i, "");
                      return `${base}-${w}w.webp ${w}w`;
                    })
                    .join(", ")}
                />
              )}
            <img loading="lazy"
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-w-full max-h-[75vh] object-contain rounded-sm"
              decoding="async"
            />
          </picture>
          
          {/* Caption */}
          <div className="mt-4 text-center">
            {currentImage.category && (
              <span className="text-accent text-sm font-medium mb-1 block">
                {currentImage.category}
              </span>
            )}
            <p className="text-primary-foreground/80 text-sm">
              {currentImage.alt}
            </p>
          </div>
        </motion.div>

        {/* Thumbnail strip */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 max-w-[80vw] overflow-x-auto px-4 py-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(index);
              }}
              className={`flex-shrink-0 w-16 h-12 rounded-sm overflow-hidden transition-all ${
                index === currentIndex
                  ? "ring-2 ring-accent opacity-100"
                  : "opacity-50 hover:opacity-80"
              }`}
            >
              <img loading="lazy" decoding="async"
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
