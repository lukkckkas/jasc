import type { ReactNode } from "react";

import { whatsappLink } from "@/lib/whatsapp";

import { ProductIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { EXTERNAL } from "./site-info";

interface Product {
  title: string;
  text: string;
  quote: string;
  icon: ReactNode;
}

const PRODUCTS: Product[] = [
  {
    title: "Janelas",
    text: "De correr, maxim-ar, basculante e de giro, para casas e comércios.",
    quote: "Olá! Quero um orçamento de janelas.",
    icon: (
      <>
        <rect x="4" y="6" width="24" height="20" />
        <path d="M16 6v20M11 14h2M19 14h2" />
      </>
    ),
  },
  {
    title: "Portas de alumínio e vidro",
    text: "Portas de giro e de correr para entrada, sacada e ambientes internos.",
    quote: "Olá! Quero um orçamento de portas de alumínio e vidro.",
    icon: (
      <>
        <rect x="8" y="3" width="16" height="26" />
        <circle cx="20.5" cy="17" r="1.2" />
      </>
    ),
  },
  {
    title: "Box de banheiro",
    text: "Vidro temperado na medida do seu banheiro, com ferragens e vedação.",
    quote: "Olá! Quero um orçamento de box de banheiro.",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="24" />
        <path d="M19 8h8v20h-8M9 12h6" />
      </>
    ),
  },
  {
    title: "Fechamento de varanda",
    text: "Envidraçamento que mantém a vista e protege do vento e da chuva.",
    quote: "Olá! Quero um orçamento de fechamento de varanda.",
    icon: (
      <>
        <rect x="4" y="4" width="24" height="18" />
        <path d="M12 4v18M20 4v18M4 26h24" />
      </>
    ),
  },
  {
    title: "Guarda-corpos e escadas",
    text: "Guarda-corpo de vidro para escadas, sacadas e mezaninos.",
    quote: "Olá! Quero um orçamento de guarda-corpo ou escada com vidro.",
    icon: (
      <>
        <path d="M4 28h6v-5h6v-5h6v-5h6" />
        <path d="M12 14v-4M18 9V5M24 4v0" />
        <path d="M4 12l24-8" strokeDasharray="2 3" />
      </>
    ),
  },
  {
    title: "Coberturas e claraboias",
    text: "Coberturas de vidro e claraboias, inclusive retráteis, que trazem luz natural.",
    quote: "Olá! Quero um orçamento de cobertura ou claraboia de vidro.",
    icon: (
      <>
        <path d="M3 12L16 5l13 7" />
        <path d="M3 12v3h26v-3M9 15v12M23 15v12" />
      </>
    ),
  },
  {
    title: "Pergolados de vidro",
    text: "Estrutura em alumínio com vidro laminado, inclusive refletivo, para áreas externas.",
    quote: "Olá! Quero um orçamento de pergolado de vidro.",
    icon: (
      <>
        <path d="M3 9h26M3 15h26M3 21h26" />
        <path d="M6 6v22M26 6v22" />
      </>
    ),
  },
  {
    title: "Divisórias e espelhos",
    text: "Divisórias de vidro para escritórios e lojas, e espelhos cortados sob medida.",
    quote: "Olá! Quero um orçamento de divisória ou espelho.",
    icon: (
      <>
        <rect x="3" y="6" width="26" height="20" />
        <path d="M11.7 6v20M20.3 6v20" />
      </>
    ),
  },
];

export function Products() {
  return (
    <section id="produtos" className="bg-secondary">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-4 py-16 sm:px-6 lg:py-[88px]">
        <SectionHeading eyebrow="Produtos" title="O que fazemos em alumínio e vidro">
          Escolha o produto e peça seu orçamento pelo WhatsApp. A mensagem já vai pronta.
        </SectionHeading>
        <div className="product-grid">
          {PRODUCTS.map((product) => (
            <div key={product.title} className="product-card">
              <div className="product-card__icon">
                <ProductIcon>{product.icon}</ProductIcon>
              </div>
              <h3>{product.title}</h3>
              <p>{product.text}</p>
              <a
                href={whatsappLink(product.quote)}
                {...EXTERNAL}
                aria-label={`Fazer orçamento de ${product.title}`}
              >
                Fazer orçamento →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
