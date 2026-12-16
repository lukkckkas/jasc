import claraboiaPoster from "@/assets/obra-claraboia-poster.jpg.asset.json";
import claraboiaVideo from "@/assets/obra-claraboia.mp4.asset.json";
import escadaPoster from "@/assets/obra-escada-poster.jpg.asset.json";
import escadaVideo from "@/assets/obra-escada.mp4.asset.json";
import pergoladoPoster from "@/assets/obra-pergolado-poster.jpg.asset.json";
import pergoladoVideo from "@/assets/obra-pergolado.mp4.asset.json";

import { InstagramIcon } from "./icons";
import { RevolvingDoor, type DoorVideo } from "./revolving-door";
import { SectionHeading } from "./section-heading";
import { EXTERNAL, INSTAGRAM_URL } from "./site-info";

const WORKS: DoorVideo[] = [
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

export function Works() {
  return (
    <section id="trabalhos" className="bg-card">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-4 py-16 sm:px-6 lg:py-[88px]">
        <SectionHeading eyebrow="Trabalhos realizados" title="Obras da JASC">
          Registros de instalações feitas pela nossa equipe.
        </SectionHeading>
        <RevolvingDoor videos={WORKS} />
        <a
          href={INSTAGRAM_URL}
          {...EXTERNAL}
          className="btn-3d inline-flex min-h-14 items-center gap-3 self-center rounded-xl py-2 pr-6 pl-2.5 text-base leading-tight font-semibold"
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
