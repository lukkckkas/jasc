import { useEffect, useRef } from "react";

import claraboiaPoster from "@/assets/obra-claraboia-poster.jpg.asset.json";
import claraboiaVideo from "@/assets/obra-claraboia.mp4.asset.json";
import escadaPoster from "@/assets/obra-escada-poster.jpg.asset.json";
import escadaVideo from "@/assets/obra-escada.mp4.asset.json";
import pergoladoPoster from "@/assets/obra-pergolado-poster.jpg.asset.json";
import pergoladoVideo from "@/assets/obra-pergolado.mp4.asset.json";
import { cn } from "@/lib/utils";

import { InstagramIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { EXTERNAL, INSTAGRAM_URL } from "./site-info";

interface Work {
  src: string;
  poster: string;
  label: string;
  caption: string;
  wide?: boolean;
}

const WORKS: Work[] = [
  {
    src: escadaVideo.url,
    poster: escadaPoster.url,
    label: "Escada com guarda-corpo de vidro",
    caption: "Escada com guarda-corpo de vidro",
  },
  {
    src: pergoladoVideo.url,
    poster: pergoladoPoster.url,
    label: "Pergolado de vidro laminado refletivo prata",
    caption: "Pergolado em vidro laminado refletivo prata",
  },
  {
    src: claraboiaVideo.url,
    poster: claraboiaPoster.url,
    label: "Claraboia retrátil de vidro",
    caption: "Claraboia retrátil",
    wide: true,
  },
];

/**
 * Shows the poster until the video scrolls into view, then plays it muted and
 * pauses it again when it leaves. Visitors who prefer reduced motion only get
 * the controls, and nothing is downloaded before it is needed.
 */
function WorkVideo({ work }: { work: Work }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={cn("flex min-w-0 flex-col gap-2.5", work.wide && "sm:col-span-2")}>
      <video
        ref={ref}
        src={work.src}
        poster={work.poster}
        muted
        loop
        playsInline
        controls
        preload="none"
        aria-label={work.label}
        className={cn(
          "block w-full rounded-sm bg-navy-deep object-cover lg:h-[480px]",
          work.wide ? "aspect-video lg:aspect-auto" : "aspect-[9/14] lg:aspect-auto",
        )}
      />
      <figcaption className="text-base leading-[1.4] font-semibold text-ink">
        {work.caption}
      </figcaption>
    </figure>
  );
}

export function Works() {
  return (
    <section id="trabalhos" className="bg-card">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-4 py-16 sm:px-6 lg:py-[88px]">
        <SectionHeading eyebrow="Trabalhos realizados" title="Obras da JASC">
          Registros de instalações feitas pela nossa equipe.
        </SectionHeading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKS.map((work) => (
            <WorkVideo key={work.src} work={work} />
          ))}
        </div>
        <a
          href={INSTAGRAM_URL}
          {...EXTERNAL}
          className="btn-3d inline-flex min-h-14 items-center gap-3 self-start rounded-xl py-2 pr-6 pl-2.5 text-base leading-tight font-semibold"
        >
          <span className="btn-3d-icon flex size-10 shrink-0 items-center justify-center rounded-lg">
            <InstagramIcon className="size-6" />
          </span>
          Ver mais trabalhos no Instagram
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
