import { motion } from "framer-motion";
import LazyImage from "@/components/LazyImage";

export interface CollageImage {
  src: string;
  alt: string;
  /** "landscape" = full width or paired; "portrait" = grouped smaller */
  orientation?: "landscape" | "portrait";
  aspectRatio?: string;
}

interface ProjectImageCollageProps {
  images: CollageImage[];
}

/**
 * Reusable collage layout for project pages.
 * - Landscape images: full-width or 2-column pairs
 * - Portrait images: grouped in 2s/3s as smaller tiles
 * - Mobile: all images stack full-width
 * - All images use object-contain, NEVER cropped
 */
const ProjectImageCollage = ({ images }: ProjectImageCollageProps) => {
  // Group images into rows for the collage
  const rows: CollageImage[][] = [];
  let i = 0;
  while (i < images.length) {
    const current = images[i];
    const next = images[i + 1];
    const nextNext = images[i + 2];

    if (current.orientation === "portrait") {
      // Group 2-3 portraits together
      const group = [current];
      if (next?.orientation === "portrait") group.push(next);
      if (nextNext?.orientation === "portrait" && group.length < 3) group.push(nextNext);
      rows.push(group);
      i += group.length;
    } else if (current.orientation === "landscape" && next?.orientation === "landscape") {
      // Pair two landscapes
      rows.push([current, next]);
      i += 2;
    } else {
      // Single full-width landscape
      rows.push([current]);
      i += 1;
    }
  }

  return (
    <div className="flex flex-col gap-3 md:gap-6">
      {rows.map((row, rowIdx) => (
        <motion.div
          key={rowIdx}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`grid gap-3 md:gap-6 grid-cols-1 ${
            row.length === 2 ? "md:grid-cols-2" : row.length === 3 ? "md:grid-cols-3" : ""
          }`}
        >
          {row.map((img, imgIdx) => (
            <div
              key={imgIdx}
              className="bg-secondary/30 flex items-center justify-center overflow-hidden rounded-sm"
            >
              <LazyImage
                src={img.src}
                alt={img.alt}
                className="w-full h-auto object-contain"
                placeholderClassName={`w-full ${img.aspectRatio ?? (img.orientation === "portrait" ? "aspect-[2/3]" : "aspect-[3/2]")}`}
              />
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
};

export default ProjectImageCollage;
