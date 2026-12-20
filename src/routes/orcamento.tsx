import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, ShieldCheck, Send } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { QuoteForm } from "@/components/site/QuoteForm";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { container, cta } from "@/components/site/ui";
import { findCollection } from "@/config/collections";
import { PRICING_NOTE } from "@/config/pricing";
import { SITE } from "@/config/site";
import { MESSAGES } from "@/lib/whatsapp";

const TITLE = "Orçamento e Contato | ORVÉLIS STUDIO";
const DESCRIPTION =
  "Solicite seu orçamento de fotografias artísticas com inteligência artificial. Preencha o pedido e envie pelo WhatsApp da ORVÉLIS STUDIO.";

export const Route = createFileRoute("/orcamento")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const value = search["categoria"];
    return typeof value === "string" && findCollection(value) ? { categoria: value } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotePage,
});

const NOTES = [
  {
    icon: Send,
    title: "Você envia pelo WhatsApp",
    text: "O site organiza as informações em uma mensagem. Você revisa e envia.",
  },
  {
    icon: MessageCircle,
    title: "Atendimento pelo estúdio",
    text: "A conversa continua no WhatsApp, com valores e condições confirmados antes da contratação.",
  },
  {
    icon: ShieldCheck,
    title: "Sem cadastro",
    text: "O site não tem login nem banco de dados: suas respostas não ficam guardadas aqui.",
  },
];

function QuotePage() {
  const { categoria } = Route.useSearch();
  const initial = findCollection(categoria)?.name ?? "";

  return (
    <>
      <PageHero eyebrow="Orçamento e contato" title="Vamos transformar sua ideia em realidade?">
        <p>Conte o que você imagina. Leva cerca de dois minutos.</p>
      </PageHero>

      <div className={`${container} grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20`}>
        <div className="border border-border bg-card p-5 sm:p-10">
          <QuoteForm key={initial} initialCategory={initial} />
        </div>

        <aside className="space-y-10 lg:pt-4">
          <ul className="space-y-8">
            {NOTES.map((n) => (
              <li key={n.title} className="flex gap-5">
                <n.icon className="mt-1 size-6 shrink-0 text-gold" strokeWidth={1.25} aria-hidden="true" />
                <div>
                  <h2 className="text-2xl">{n.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{n.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-border pt-8">
            <p className="eyebrow">Prefere conversar?</p>
            <p className="mt-3 font-display text-3xl">{SITE.whatsappDisplay}</p>
            <WhatsAppLink message={MESSAGES.general} className={`${cta({ variant: "outline" })} mt-5`}>
              <WhatsAppIcon />
              Falar pelo WhatsApp
            </WhatsAppLink>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{PRICING_NOTE}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
