import { whatsappLink } from "@/lib/whatsapp";

export const ADDRESS = "Rua Otávio Azevedo, 37 · Nova Iguaçu · RJ";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rua+Ot%C3%A1vio+Azevedo+37+Nova+Igua%C3%A7u+RJ";
export const INSTAGRAM_URL = "https://www.instagram.com/jasc_aluminio_e_vidro/";
export const INSTAGRAM_HANDLE = "@jasc_aluminio_e_vidro";
export const GENERAL_QUOTE_LINK = whatsappLink(
  "Olá! Quero um orçamento de esquadrias de alumínio e vidro.",
);

export const NAV_LINKS = [
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#produtos", label: "Produtos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
] as const;

/** Opens outside the page: WhatsApp, Maps and Instagram never replace the site. */
export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;
