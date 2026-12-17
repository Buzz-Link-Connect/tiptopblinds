import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  kind?: "image" | "video";
  poster?: string;
}

interface MediaLightboxProps {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Full-screen viewer: arrow keys and swipe move between items, Escape closes, Tab stays inside, the caption is the alt text. */
export default function MediaLightbox({ items, index, onChange }: MediaLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const open = index !== null;
  const count = items.length;

  useEffect(() => {
    if (index === null) return;
    const step = (delta: number) => onChange((index + delta + count) % count);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChange(null);
      else if (event.key === "ArrowLeft") step(-1);
      else if (event.key === "ArrowRight") step(1);
      else if (event.key === "Tab") {
        // Keep keyboard focus inside the viewer while it is open.
        const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>("button, video[controls]") ?? [])
          .filter((element) => element.offsetParent !== null);
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (!first || !last) return;
        const active = document.activeElement;
        if (!dialogRef.current?.contains(active)) { event.preventDefault(); first.focus(); }
        else if (event.shiftKey && active === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && active === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onChange]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open]);

  if (index === null) return null;
  const item = items[index];
  if (!item) return null;
  const step = (delta: number) => onChange((index + delta + count) % count);
  const control = "flex size-11 items-center justify-center rounded-sm text-background/80 transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-background";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Project photos"
      className="fixed inset-0 z-[110] flex flex-col bg-foreground/95"
      onClick={() => onChange(null)}
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        const end = event.changedTouches[0]?.clientX;
        touchStart.current = null;
        if (start === null || end === undefined || count < 2) return;
        if (end - start > 50) step(-1);
        else if (start - end > 50) step(1);
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-sm text-background/80" onClick={(event) => event.stopPropagation()}>
        <span aria-live="polite">{index + 1} / {count}</span>
        <button ref={closeRef} type="button" className={control} aria-label="Close photos" onClick={() => onChange(null)}>
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 md:px-6">
        {count > 1 && (
          <button type="button" className={`${control} hidden shrink-0 sm:flex`} aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); step(-1); }}>
            <ChevronLeft className="size-8" aria-hidden="true" />
          </button>
        )}
        <figure className="flex h-full min-w-0 flex-1 flex-col items-center justify-center">
          {item.kind === "video" ? (
            <video
              key={item.src}
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              muted
              playsInline
              aria-label={item.alt}
              className="max-h-[calc(100%-3.5rem)] max-w-full rounded-sm"
              onClick={(event) => event.stopPropagation()}
            />
          ) : (
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              decoding="async"
              className="max-h-[calc(100%-3.5rem)] max-w-full rounded-sm object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          )}
          <figcaption className="mt-3 max-w-2xl px-2 text-center text-sm text-background/80">{item.alt}</figcaption>
        </figure>
        {count > 1 && (
          <button type="button" className={`${control} hidden shrink-0 sm:flex`} aria-label="Next photo" onClick={(event) => { event.stopPropagation(); step(1); }}>
            <ChevronRight className="size-8" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="flex h-14 shrink-0 items-center justify-center gap-6 sm:h-6" onClick={(event) => event.stopPropagation()}>
        {count > 1 && (
          <>
            <button type="button" className={`${control} sm:hidden`} aria-label="Previous photo" onClick={() => step(-1)}>
              <ChevronLeft className="size-7" aria-hidden="true" />
            </button>
            <button type="button" className={`${control} sm:hidden`} aria-label="Next photo" onClick={() => step(1)}>
              <ChevronRight className="size-7" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
