import { useEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

export interface DoorVideo {
  src: string;
  poster: string;
  label: string;
  caption: string;
  /** Landscape videos are shown whole over a blurred copy of their poster. */
  wide?: boolean;
}

const CONTROL =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-primary transition-colors hover:bg-secondary";

function Glyph({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
    >
      <path d={d} />
    </svg>
  );
}

/**
 * The videos are the panes of a revolving glass door. Only the pane in front
 * plays; when it ends the door turns and the next one starts. Nothing is
 * downloaded until a pane first reaches the front while the door is on screen,
 * and visitors who prefer reduced motion start with the door stopped.
 */
export function RevolvingDoor({ videos }: { videos: DoorVideo[] }) {
  const count = videos.length;
  const step = 360 / count;
  // Counts turns instead of wrapping, so the door always keeps turning the same way.
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const active = ((turn % count) + count) % count;

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting);
      },
      { threshold: 0.35 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === active) {
        if (playing && inView) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      } else {
        video.pause();
        if (video.readyState > 0) video.currentTime = 0;
      }
    });
  }, [active, playing, inView]);

  const current = videos[active];

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        ref={stageRef}
        role="group"
        aria-roledescription="carrossel"
        aria-label="Vídeos das obras da JASC"
        className="door-stage w-full"
      >
        <div aria-hidden="true" className="door-floor" />
        <div className="door-ring" style={{ "--door-turn": `${-turn * step}deg` } as CSSProperties}>
          {videos.map((video, index) => {
            const front = index === active;
            return (
              <div
                key={video.src}
                className="door-pane"
                data-front={front}
                aria-hidden={!front}
                style={{ "--pane-angle": `${index * step}deg` } as CSSProperties}
              >
                {video.wide ? (
                  <img
                    src={video.poster}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full scale-125 object-cover opacity-70 blur-xl"
                  />
                ) : null}
                <video
                  ref={(element) => {
                    videoRefs.current[index] = element;
                  }}
                  src={video.src}
                  poster={video.poster}
                  muted={muted}
                  playsInline
                  preload="none"
                  tabIndex={-1}
                  aria-label={video.label}
                  onEnded={() => {
                    if (index === active) setTurn((value) => value + 1);
                  }}
                  className={cn(
                    "relative block size-full",
                    video.wide ? "object-contain" : "object-cover",
                  )}
                />
              </div>
            );
          })}
        </div>
      </div>

      <p aria-live={playing ? "off" : "polite"} className="text-center text-lg font-semibold text-ink">
        {current?.caption}
        <span className="ml-2 font-mono text-sm font-medium text-muted-foreground">
          {active + 1}/{count}
        </span>
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Vídeo anterior"
          onClick={() => setTurn((value) => value - 1)}
          className={CONTROL}
        >
          <Glyph d="M15 5l-7 7 7 7" />
        </button>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-navy-deep"
        >
          <Glyph d={playing ? "M9 5v14M15 5v14" : "M8 5l11 7-11 7z"} />
          {playing ? "Pausar vídeos" : "Reproduzir vídeos"}
        </button>
        <button
          type="button"
          aria-label="Próximo vídeo"
          onClick={() => setTurn((value) => value + 1)}
          className={CONTROL}
        >
          <Glyph d="M9 5l7 7-7 7" />
        </button>
        <button
          type="button"
          aria-label={muted ? "Ativar som" : "Desativar som"}
          onClick={() => setMuted((value) => !value)}
          className={CONTROL}
        >
          <Glyph
            d={
              muted
                ? "M4 9v6h4l5 4V5L8 9H4zM17 9l5 6M22 9l-5 6"
                : "M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"
            }
          />
        </button>
      </div>
    </div>
  );
}
