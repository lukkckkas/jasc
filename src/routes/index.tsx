import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Hero, Highlights } from "@/components/site/hero";
import { Products } from "@/components/site/products";
import { GlassTypes, Services } from "@/components/site/services";
import { SiteFooter, WhatsAppFab } from "@/components/site/site-footer";
import { SiteHeader, TopBar } from "@/components/site/site-header";
import { INSTAGRAM_URL } from "@/components/site/site-info";
import { Works } from "@/components/site/works";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

const TITLE = "JASC Alumínio e Vidros | Esquadrias e vidros sob medida em Nova Iguaçu, RJ";
const DESCRIPTION =
  "Janelas, portas, box de banheiro, fechamento de varanda, guarda-corpos, coberturas e pergolados de vidro em Nova Iguaçu, RJ. Medição no local, fabricação e instalação. Orçamento pelo WhatsApp.";

const BUSINESS_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "JASC Alumínio e Vidros",
  description: DESCRIPTION,
  telephone: `+${WHATSAPP_NUMBER}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Otávio Azevedo, 37",
    addressLocality: "Nova Iguaçu",
    addressRegion: "RJ",
    addressCountry: "BR",
  },
  areaServed: "Nova Iguaçu, RJ",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:30",
      closes: "17:30",
    },
  ],
  sameAs: [INSTAGRAM_URL],
});

// The hero photo is served from a relative address, so no og:image is set here:
// hosting supplies the link preview image.
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "JASC Alumínio e Vidros" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    scripts: [{ type: "application/ld+json", children: BUSINESS_JSON_LD }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-card focus:px-4 focus:py-3 focus:font-semibold focus:text-primary"
      >
        Ir para o conteúdo
      </a>
      <TopBar />
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <Highlights />
        <Works />
        <Products />
        <Services />
        <GlassTypes />
        <About />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
