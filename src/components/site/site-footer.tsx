import logo from "@/assets/jasc-logo.jpg.asset.json";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./icons";
import {
  ADDRESS,
  EXTERNAL,
  GENERAL_QUOTE_LINK,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
} from "./site-info";

const FOOTER_PRODUCTS = [
  "Janelas e portas",
  "Box de banheiro",
  "Fechamento de varanda",
  "Guarda-corpos e escadas",
  "Coberturas e pergolados",
  "Divisórias e espelhos",
];

const FOOTER_LINK =
  "focus-on-dark inline-flex min-h-9 items-center text-primary-foreground hover:underline";

export function SiteFooter() {
  return (
    <footer className="bg-navy-ink text-on-dark-muted">
      <div className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-9 px-4 pt-14 pb-10 text-[15px] leading-[1.7] sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-3 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <img
              src={logo.url}
              alt=""
              width={72}
              height={72}
              loading="lazy"
              className="size-[72px] shrink-0 rounded-full object-cover"
            />
            <span className="flex flex-col gap-1">
              <span className="font-display text-[28px] leading-none font-bold tracking-[0.02em] text-primary-foreground">
                JASC
              </span>
              <span className="text-sm leading-none font-medium">Alumínio e Vidros</span>
            </span>
          </div>
          <span>Esquadrias de alumínio e vidros em Nova Iguaçu, RJ.</span>
        </div>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="eyebrow mb-1.5 text-xs text-on-dark-subtle">Produtos</span>
          {FOOTER_PRODUCTS.map((product) => (
            <a key={product} href="#produtos" className="focus-on-dark hover:text-primary-foreground">
              {product}
            </a>
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="eyebrow mb-1.5 text-xs text-on-dark-subtle">Contato</span>
          <a href={whatsappLink()} {...EXTERNAL} className={FOOTER_LINK}>
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a href={MAPS_URL} {...EXTERNAL} className="focus-on-dark hover:text-primary-foreground">
            {ADDRESS}
          </a>
          <span>Seg a Sáb, 7h30 às 17h30</span>
          <a href={INSTAGRAM_URL} {...EXTERNAL} className={FOOTER_LINK}>
            Instagram {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
      <div className="border-t border-navy-line">
        <div className="mx-auto max-w-[1200px] px-4 pt-[18px] pb-24 text-sm leading-normal text-on-dark-subtle sm:px-6 sm:pb-[18px]">
          © {new Date().getFullYear()} JASC Alumínio e Vidros. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={GENERAL_QUOTE_LINK}
      {...EXTERNAL}
      aria-label="Falar com a JASC no WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-14 min-w-14 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-[15px] text-[15px] leading-none font-bold text-whatsapp-foreground shadow-(--shadow-fab) transition-colors duration-200 hover:bg-whatsapp-hover sm:px-[18px]"
    >
      <WhatsAppIcon className="size-[26px] shrink-0" />
      <span className="hidden sm:inline">Orçamento pelo WhatsApp</span>
    </a>
  );
}
