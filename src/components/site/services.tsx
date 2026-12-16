import { whatsappLink } from "@/lib/whatsapp";

import { CheckIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { EXTERNAL } from "./site-info";

const SERVICES = [
  {
    title: "Instalação",
    items: [
      "Medição no local",
      "Fabricação sob medida",
      "Instalação e ajuste das folhas",
      "Vedação contra infiltração",
    ],
    cta: "Solicitar instalação",
    quote: "Olá! Quero um orçamento de instalação de esquadrias.",
  },
  {
    title: "Manutenção e reparos",
    items: [
      "Troca de vidros quebrados ou trincados",
      "Regulagem de folhas e troca de roldanas",
      "Troca de fechos, fechaduras e ferragens",
      "Troca de borrachas e nova vedação",
    ],
    cta: "Pedir manutenção",
    quote: "Olá! Preciso de manutenção ou reparo em esquadrias.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-card">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-4 py-16 sm:px-6 lg:py-[88px]">
        <SectionHeading eyebrow="Serviços" title="Do projeto à manutenção" />
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="flex min-w-0 flex-col gap-5 rounded-sm border border-border bg-background p-6 sm:p-8"
            >
              <h3 className="font-display text-[26px] leading-[1.2] font-semibold text-navy-deep">
                {service.title}
              </h3>
              <ul className="flex flex-col gap-3 text-base leading-normal">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(service.quote)}
                {...EXTERNAL}
                className="inline-flex min-h-12 items-center justify-center self-start rounded-sm bg-primary px-6 text-base leading-none font-semibold text-primary-foreground transition-colors duration-200 hover:bg-navy-deep"
              >
                {service.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const GLASS_TYPES = [
  {
    title: "Comum",
    use: "Incolor ou colorido",
    text: "Para peças que não ficam expostas a impacto. Quando quebra, solta pedaços grandes e cortantes.",
  },
  {
    title: "Temperado",
    use: "Box, portas, divisórias",
    text: "Passa por tratamento térmico e resiste mais a impacto e a variações de temperatura. Se quebra, solta pedaços pequenos. Não pode ser cortado depois de pronto.",
  },
  {
    title: "Laminado",
    use: "Coberturas, pergolados, guarda-corpos",
    text: "Duas ou mais lâminas unidas por uma película. Se quebra, os fragmentos ficam presos. Indicado onde a segurança pesa mais.",
  },
];

export function GlassTypes() {
  return (
    <section aria-label="Tipos de vidro" className="bg-primary">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading eyebrow="Tipos de vidro" title="Qual vidro usar" onDark>
          A escolha depende do local, do tamanho do vão e do risco de impacto. Na medição,
          indicamos o ideal para o seu caso.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-3">
          {GLASS_TYPES.map((glass) => (
            <div key={glass.title} className="flex min-w-0 flex-col gap-3 rounded-sm bg-card p-7">
              <h3 className="text-[21px] leading-[1.3] font-bold text-ink">{glass.title}</h3>
              <p className="eyebrow text-xs tracking-[0.06em] text-muted-foreground">{glass.use}</p>
              <p className="text-[15px] leading-[1.6]">{glass.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
