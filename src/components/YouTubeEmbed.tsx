import { useState, useRef, useEffect, useCallback, useId } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  className?: string;
  /** Use paddingBottom style instead of aspect-video class */
  aspectRatioPadding?: boolean;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: (() => void) | undefined;
  }
}

let ytApiLoaded = false;
let ytApiLoading = false;
const ytApiCallbacks: (() => void)[] = [];

function loadYTApi(): Promise<void> {
  if (ytApiLoaded) return Promise.resolve();
  return new Promise((resolve) => {
    if (ytApiLoading) {
      ytApiCallbacks.push(resolve);
      return;
    }
    ytApiLoading = true;
    ytApiCallbacks.push(resolve);
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = () => {
      ytApiLoaded = true;
      ytApiCallbacks.forEach((cb) => cb());
      ytApiCallbacks.length = 0;
    };
  });
}

const YouTubeEmbed = ({ videoId, title, className = "", aspectRatioPadding = false }: YouTubeEmbedProps) => {
  const [isMuted, setIsMuted] = useState(true);
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reactId = useId().replace(/[:]/g, "");
  const playerDivId = useRef(`yt-${videoId}-${reactId}`);

  const initPlayer = useCallback(() => {
    if (!window.YT?.Player || playerRef.current) return;
    playerRef.current = new window.YT.Player(playerDivId.current, {
      videoId,
      playerVars: {
        autoplay: 1,
        mute: 1,
        loop: 1,
        playlist: videoId,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        showinfo: 0,
        iv_load_policy: 3,
        controls: 0,
        disablekb: 1,
      },
      events: {
        onReady: () => {},
      },
    });
  }, [videoId]);

  // Only load YouTube when the video is close to the screen, so pages don't
  // download ~1.5 MB of player code and video up front.
  useEffect(() => {
    const el = containerRef.current;
    let cancelled = false;
    const start = () => { if (!cancelled) loadYTApi().then(initPlayer); };
    let io: IntersectionObserver | undefined;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io?.disconnect(); start(); }
      }, { rootMargin: "300px 0px" });
      io.observe(el);
    } else {
      start();
    }
    return () => {
      cancelled = true;
      io?.disconnect();
      if (playerRef.current?.destroy) {
        try { playerRef.current.destroy(); } catch {}
      }
      playerRef.current = null;
    };
  }, [initPlayer]);

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isMuted) {
      player.unMute();
      player.setVolume(80);
    } else {
      player.mute();
    }
    setIsMuted(!isMuted);
  };

  const wrapperClass = aspectRatioPadding
    ? `relative w-full rounded-lg overflow-hidden ${className}`
    : `relative aspect-video rounded-sm overflow-hidden ${className}`;

  return (
    <div
      ref={containerRef}
      className={wrapperClass}
      style={aspectRatioPadding ? { paddingBottom: "56.25%" } : undefined}
    >
      <div id={playerDivId.current} className="absolute inset-0 w-full h-full" />
      <button
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute bottom-3 right-3 z-10 bg-foreground/70 hover:bg-foreground/90 text-background rounded-full p-2.5 transition-all duration-200 backdrop-blur-xs"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
    </div>
  );
};

export default YouTubeEmbed;
