import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import heroMobilePicture from "@/assets/hero-mobile.jpg?w=480;800&format=webp&quality=78&as=picture";
import ResponsiveImage from "@/components/ResponsiveImage";

const HeroSection = () => {
  const heroRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let idle: number | undefined;
    const start = () => {
      // Wait for load and idle time before attaching video.
      timer = setTimeout(() => {
        if (window.requestIdleCallback) idle = window.requestIdleCallback(() => setVideoReady(true), { timeout: 2000 });
        else setVideoReady(true);
      }, 250);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("load", start);
      if (timer) clearTimeout(timer);
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
    };
  }, []);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1.08, 1]);

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
      <motion.div
        className="absolute inset-0"
        style={{ scale: heroScale }}
      >
        {/* Mobile hero image is in the server HTML (CSS decides which one shows),
            so it can paint before any JavaScript runs. */}
        <ResponsiveImage
          picture={heroMobilePicture}
          alt="Tip Top Blinds Melbourne"
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          wrapperClassName="md:hidden"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Desktop video: the file is only attached on desktop, so phones never download it. */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={isDesktop ? "/videos/hero-poster.jpg" : undefined}
          className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none min-w-full min-h-full w-auto h-auto object-cover"
          ref={(el) => { if (el) el.playbackRate = 0.75; }}
          src={isDesktop && videoReady ? "/videos/hero-banner.mp4" : undefined}
        />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      <motion.div
        className="relative z-10 text-center"
        style={{ opacity: heroOpacity }}
      >
        <motion.h1
          className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-[0.2em] uppercase"
          // Visible in the server HTML (no fade from opacity 0) so it counts as
          // painted on first render instead of after hydration (mobile LCP).
          initial={{ letterSpacing: "0.35em" }}
          animate={{ letterSpacing: "0.2em" }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Roller Blinds, Curtains & Awnings
        </motion.h1>
        <motion.p
          className="text-sm md:text-base text-white/70 tracking-[0.15em] uppercase mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          Made for Your Home
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          className="mt-8"
        >
          <Button asChild size="lg" className="bg-transparent border border-white/70 text-white hover:bg-white/10 tracking-[0.25em] uppercase font-medium text-xs px-10">
            <Link to="/contact">
              Book Consult
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
