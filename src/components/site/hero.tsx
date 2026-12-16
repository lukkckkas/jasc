import heroImage from "@/assets/hero-fachada.jpg.asset.json";

import { WhatsAppIcon } from "./icons";
import { EXTERNAL, GENERAL_QUOTE_LINK } from "./site-info";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-navy-deep">
      <img
        src={heroImage.url}
        alt=""
        width={1920}
        height={1264}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-(image:--gradient-hero)" />
      <div className="mx-auto flex max-w-[1200px] px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-[136px]">
        <div className="flex max-w-[680px] min-w-0 flex-col gap-6">
          <p className="eyebrow text-on-dark-muted">
            Esquadrias de alumínio · Vidros · Nova Iguaçu, RJ
          </p>
          <h1 className="font-display text-[clamp(2.25rem,5.4vw,4.25rem)] leading-[1.06] font-semibold tracking-[-0.01em] text-balance text-primary-foreground">
            Alumínio e vidro feitos na medida do seu espaço
          </h1>
          <p className="max-w-[540px] text-[17px] leading-[1.6] text-on-dark sm:text-[19px]">
            Janelas, portas, box, varandas, guarda-corpos, coberturas e pergolados. Medimos no
            local, fabricamos e instalamos.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={GENERAL_QUOTE_LINK}
              {...EXTERNAL}
              className="focus-on-dark inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm bg-whatsapp px-7 text-[17px] leading-none font-bold text-whatsapp-foreground transition-colors duration-200 hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="size-[22px] shrink-0" />
              Pedir orçamento no WhatsApp
            </a>
            <a
              href="#trabalhos"
              className="focus-on-dark inline-flex min-h-[52px] items-center justify-center rounded-sm border-2 border-primary-foreground px-7 text-[17px] leading-none font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary-foreground/15"
            >
              Ver trabalhos
            </a>
          </div>
          <p className="text-[15px] leading-normal text-on-dark-muted">
            Atendimento de segunda a sábado, das 7h30 às 17h30. Pelo WhatsApp, você fala com a
            gente a qualquer hora.
          </p>
        </div>
      </div>
    </section>
  );
}

const HIGHLIGHTS = [
  { title: "Medição no local", text: "Conferimos vãos e prumos antes de cortar." },
  { title: "Fabricação e instalação", text: "Do perfil ao vidro, tudo feito para o seu vão." },
  { title: "Manutenção e reparos", text: "Também cuidamos do que já está instalado." },
  { title: "Atendimento direto", text: "Fale pelo WhatsApp e receba retorno sem burocracia." },
];

export function Highlights() {
  return (
    <section aria-label="Como trabalhamos" className="bg-secondary">
      <div className="mx-auto grid max-w-[1200px] gap-x-8 gap-y-7 px-4 py-11 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {HIGHLIGHTS.map((item) => (
          <div key={item.title} className="flex flex-col gap-1.5 border-t-2 border-primary pt-4">
            <h2 className="text-lg leading-[1.3] font-bold text-ink">{item.title}</h2>
            <p className="text-[15px] leading-[1.6]">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
