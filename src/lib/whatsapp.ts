export const WHATSAPP_NUMBER = "5521996114365";
export const WHATSAPP_DISPLAY = "(21) 99611-4365";

/** Link that opens a WhatsApp chat with the JASC number, optionally with a ready message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const QUOTE_TYPES = [
  "Janela",
  "Porta de alumínio e vidro",
  "Box de banheiro",
  "Fechamento de varanda",
  "Guarda-corpo ou escada com vidro",
  "Cobertura ou claraboia",
  "Pergolado de vidro",
  "Divisória ou espelho",
  "Manutenção ou reparo",
  "Outro",
] as const;

export type QuoteType = (typeof QUOTE_TYPES)[number];

export interface QuoteRequest {
  nome: string;
  tipo: string;
  medidas: string;
  detalhes: string;
}

/** The message the quote form sends: empty fields are left out. */
export function buildQuoteMessage({ nome, tipo, medidas, detalhes }: QuoteRequest): string {
  const name = nome.trim();
  const sizes = medidas.trim();
  const details = detalhes.trim();
  let message = "Olá, JASC!";
  if (name) message += ` Meu nome é ${name}.`;
  message += ` Quero um orçamento de: ${tipo || QUOTE_TYPES[0]}.`;
  if (sizes) message += ` Medidas: ${sizes}.`;
  if (details) message += ` Detalhes: ${details}`;
  return message;
}
