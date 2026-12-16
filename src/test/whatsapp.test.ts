import { describe, expect, it } from "vitest";

import { buildQuoteMessage, whatsappLink } from "@/lib/whatsapp";

describe("quote message sent to WhatsApp", () => {
  it("includes every field the visitor filled in", () => {
    expect(
      buildQuoteMessage({
        nome: " Maria ",
        tipo: "Box de banheiro",
        medidas: "1,20 m por 1,90 m",
        detalhes: "Vidro fumê",
      }),
    ).toBe(
      "Olá, JASC! Meu nome é Maria. Quero um orçamento de: Box de banheiro. Medidas: 1,20 m por 1,90 m. Detalhes: Vidro fumê",
    );
  });

  it("leaves out the fields left empty", () => {
    expect(buildQuoteMessage({ nome: "", tipo: "Janela", medidas: "  ", detalhes: "" })).toBe(
      "Olá, JASC! Quero um orçamento de: Janela.",
    );
  });

  it("opens the chat with the JASC number and the encoded message", () => {
    expect(whatsappLink("Olá! Quero um orçamento.")).toBe(
      "https://wa.me/5521996114365?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento.",
    );
    expect(whatsappLink()).toBe("https://wa.me/5521996114365");
  });
});
