import { useState, useRef, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import YouTubeEmbed from "@/components/YouTubeEmbed";

interface Mp4Video {
  src: string;
  title: string;
}

interface YTVideo {
  id: string;
  title: string;
}

interface Props {
  videos: Mp4Video[];
  mobileVideos?: Mp4Video[];
  youtubeVideos: YTVideo[];
}

const Mp4Slide = ({ src, title }: Mp4Video) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [muted, setMuted] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  return (
    <div ref={containerRef} className="relative aspect-video bg-black rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        src={isVisible ? src : undefined}
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        className="w-full h-full object-cover"
      />
      <button
        onClick={toggleMute}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="absolute bottom-3 right-3 z-10 bg-foreground/70 hover:bg-foreground/90 text-background rounded-full p-2.5 transition-all duration-200 backdrop-blur-sm"
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
      <div className="absolute bottom-3 left-3 z-10">
        <span className="text-xs font-medium text-white/90 bg-black/40 backdrop-blur-sm px-2 py-1 rounded">
          {title}
        </span>
      </div>
    </div>
  );
};

const ShowroomVideoSlider = ({ videos, mobileVideos, youtubeVideos }: Props) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    setIsMobile(mql.matches);
    const handler = () => setIsMobile(mql.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const displayVideos = isMobile && mobileVideos ? [...mobileVideos, ...videos.filter(v => !mobileVideos.some(mv => mv.src === v.src))] : videos;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-medium tracking-tight text-foreground" style={{ fontFamily: "'Metropolis', sans-serif" }}>
            Explore Our Showroom
          </h2>
        </motion.div>

        <div className="relative max-w-7xl mx-auto">
          {/* Nav Buttons */}
          <button
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canScrollPrev}
            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-20 bg-background/90 hover:bg-background shadow-lg rounded-full p-2.5 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous videos"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canScrollNext}
            className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-20 bg-background/90 hover:bg-background shadow-lg rounded-full p-2.5 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next videos"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          {/* Carousel */}
          <div ref={emblaRef} className="overflow-hidden rounded-lg">
            <div className="flex gap-4">
              {/* MP4 Videos */}
              {displayVideos.map((video, i) => (
                <div
                  key={video.src}
                  className="flex-[0_0_70%] sm:flex-[0_0_45%] md:flex-[0_0_33%] min-w-0"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
                  >
                    <Mp4Slide {...video} />
                  </motion.div>
                </div>
              ))}
              {/* YouTube Videos */}
              {youtubeVideos.map((video, i) => (
                <div
                  key={video.id}
                  className="flex-[0_0_70%] sm:flex-[0_0_45%] md:flex-[0_0_33%] min-w-0"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="rounded-lg overflow-hidden shadow-md"
                  >
                    <YouTubeEmbed videoId={video.id} title={video.title} />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowroomVideoSlider;
