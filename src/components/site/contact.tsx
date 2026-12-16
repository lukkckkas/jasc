import { useState, type ReactNode } from "react";

import {
  QUOTE_TYPES,
  WHATSAPP_DISPLAY,
  buildQuoteMessage,
  whatsappLink,
} from "@/lib/whatsapp";

import { WhatsAppIcon } from "./icons";
import { ADDRESS, EXTERNAL, INSTAGRAM_HANDLE, INSTAGRAM_URL, MAPS_URL } from "./site-info";

const FIELD =
  "w-full rounded-sm border-[1.5px] border-input bg-card px-3.5 text-base text-ink placeholder:text-muted-foreground";
const LABEL = "text-[15px] leading-[1.3] font-semibold text-ink";
const INFO_LINK = "inline-flex min-h-8 items-center font-semibold text-primary hover:text-navy-deep";

function Info({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="eyebrow text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

export function Contact() {
  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState<string>(QUOTE_TYPES[0]);
  const [medidas, setMedidas] = useState("");
  const [detalhes, setDetalhes] = useState("");

  const href = whatsappLink(buildQuoteMessage({ nome, tipo, medidas, detalhes }));

  return (
    <section id="contato" className="bg-secondary">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-[88px]">
        <div className="flex min-w-0 flex-col gap-5">
          <p className="eyebrow text-muted-foreground">Contato</p>
          <h2 className="font-display text-[clamp(1.875rem,3.6vw,2.625rem)] leading-[1.12] font-semibold text-balance text-navy-deep">
            Peça seu orçamento
          </h2>
          <p className="text-lg leading-[1.6]">
            Preencha o formulário e envie pelo WhatsApp. Se ainda não tiver as medidas, tudo bem:
            medimos na visita.
          </p>
          <div className="flex flex-col gap-3.5 text-base leading-normal">
            <Info label="WhatsApp">
              <a href={whatsappLink()} {...EXTERNAL} className={INFO_LINK}>
                {WHATSAPP_DISPLAY}
              </a>
            </Info>
            <Info label="Endereço">
              <a href={MAPS_URL} {...EXTERNAL} className={INFO_LINK}>
                {ADDRESS}
              </a>
            </Info>
            <Info label="Horário">
              <span>Segunda a sábado, das 7h30 às 17h30</span>
              <span>Contato pelo WhatsApp a qualquer hora</span>
            </Info>
            <Info label="Instagram">
              <a href={INSTAGRAM_URL} {...EXTERNAL} className={INFO_LINK}>
                {INSTAGRAM_HANDLE}
              </a>
            </Info>
          </div>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            window.open(href, "_blank", "noopener,noreferrer");
          }}
          className="flex min-w-0 flex-col gap-5 rounded-sm border border-border bg-card p-5 sm:p-8"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="nome" className={LABEL}>
              Seu nome
            </label>
            <input
              id="nome"
              type="text"
              autoComplete="name"
              maxLength={80}
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              className={`${FIELD} min-h-12`}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tipo" className={LABEL}>
              O que você precisa
            </label>
            <select
              id="tipo"
              value={tipo}
              onChange={(event) => setTipo(event.target.value)}
              className={`${FIELD} min-h-12`}
            >
              {QUOTE_TYPES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="medidas" className={LABEL}>
              Medidas, se souber
            </label>
            <input
              id="medidas"
              type="text"
              maxLength={120}
              placeholder="Ex.: 1,20 m de largura por 1,00 m de altura"
              value={medidas}
              onChange={(event) => setMedidas(event.target.value)}
              className={`${FIELD} min-h-12`}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="detalhes" className={LABEL}>
              Detalhes do pedido
            </label>
            <textarea
              id="detalhes"
              rows={4}
              maxLength={600}
              value={detalhes}
              onChange={(event) => setDetalhes(event.target.value)}
              className={`${FIELD} min-h-28 resize-y py-3 leading-normal`}
            />
          </div>
          <a
            href={href}
            {...EXTERNAL}
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm bg-whatsapp px-7 text-[17px] leading-none font-bold text-whatsapp-foreground transition-colors duration-200 hover:bg-whatsapp-hover"
          >
            <WhatsAppIcon className="size-[22px] shrink-0" />
            Enviar pelo WhatsApp
          </a>
          <p className="-mt-1.5 text-sm leading-normal text-muted-foreground">
            O WhatsApp abre com a mensagem pronta. É só enviar.
          </p>
        </form>
      </div>
    </section>
  );
}
