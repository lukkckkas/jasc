import logo from "@/assets/jasc-logo.jpg.asset.json";

const VALUES = [
  { title: "Medida certa", text: "Medimos no local para que a peça encaixe no seu vão." },
  {
    title: "Acabamento cuidadoso",
    text: "Alinhamento das folhas, vedação e limpeza ao final da instalação.",
  },
  { title: "Atendimento direto", text: "Você fala pelo WhatsApp com quem cuida da sua obra." },
];

export function About() {
  return (
    <section id="sobre" className="bg-background">
      <div className="mx-auto grid max-w-[1200px] items-start gap-x-16 gap-y-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:py-[88px]">
        <div className="flex min-w-0 flex-col gap-5">
          <p className="eyebrow text-muted-foreground">Sobre nós</p>
          <h2 className="font-display text-[clamp(1.875rem,3.6vw,2.625rem)] leading-[1.12] font-semibold text-balance text-navy-deep">
            JASC Alumínio e Vidros
          </h2>
          <p className="max-w-[520px] text-lg leading-[1.7]">
            Trabalhamos com esquadrias de alumínio e vidros em Nova Iguaçu, RJ. Fazemos todos os
            serviços da área: da medição à instalação, e também manutenção e reparos.
          </p>
          <img
            src={logo.url}
            alt="Logo da JASC Alumínio e Vidros"
            width={120}
            height={120}
            loading="lazy"
            className="size-[120px] rounded-full border border-border object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          {VALUES.map((value) => (
            <div key={value.title} className="flex flex-col gap-1.5 border-t-2 border-primary pt-4">
              <h3 className="text-xl leading-[1.3] font-bold text-ink">{value.title}</h3>
              <p className="text-base leading-[1.6]">{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
