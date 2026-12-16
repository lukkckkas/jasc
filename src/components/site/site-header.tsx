import { useEffect, useState } from "react";

import logo from "@/assets/jasc-logo.jpg.asset.json";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";

import { ADDRESS, EXTERNAL, GENERAL_QUOTE_LINK, MAPS_URL, NAV_LINKS } from "./site-info";

export function TopBar() {
  return (
    <div className="bg-navy-deep text-on-dark">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-0 px-4 py-1.5 text-[13px] leading-normal sm:px-6 sm:py-2 sm:text-sm">
        <a
          href={MAPS_URL}
          {...EXTERNAL}
          className="focus-on-dark inline-flex min-h-8 items-center text-on-dark hover:text-primary-foreground"
        >
          {ADDRESS}
        </a>
        <span className="hidden lg:inline">
          Seg a Sáb, 7h30 às 17h30 · WhatsApp a qualquer hora
        </span>
        <a
          href={whatsappLink()}
          {...EXTERNAL}
          className="focus-on-dark inline-flex min-h-8 items-center font-semibold text-primary-foreground"
        >
          {WHATSAPP_DISPLAY}
        </a>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:py-2.5">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex min-h-12 min-w-0 items-center gap-3 text-ink"
        >
          <img
            src={logo.url}
            alt=""
            width={76}
            height={76}
            className="size-[52px] shrink-0 rounded-full border border-border object-cover lg:size-[76px]"
          />
          <span className="flex min-w-0 flex-col gap-1">
            <span className="font-display text-2xl leading-none font-bold tracking-[0.02em] text-primary lg:text-3xl">
              JASC
            </span>
            <span className="truncate text-[13px] leading-none font-medium text-muted-foreground lg:text-[15px]">
              Alumínio e Vidros
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-x-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-[15px] leading-none font-medium text-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href={GENERAL_QUOTE_LINK}
            {...EXTERNAL}
            className="ml-2 inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-5 text-[15px] leading-none font-semibold text-primary-foreground transition-colors duration-200 hover:bg-navy-deep"
          >
            Solicitar orçamento
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-sm border border-border text-primary transition-colors hover:bg-secondary lg:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-6"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="border-t border-border bg-card lg:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col px-4 pt-1 pb-4 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-border text-base font-medium text-foreground hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href={GENERAL_QUOTE_LINK}
              {...EXTERNAL}
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-5 text-base font-semibold text-primary-foreground transition-colors duration-200 hover:bg-navy-deep"
            >
              Solicitar orçamento
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
