import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import {
  PLANS,
  PLAN_INCLUDES,
  PRICING_NOTE,
  formatBRL,
  pricePerImageCents,
  savingsCents,
  type Plan,
} from "@/config/pricing";
import { MESSAGES } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppLink } from "./WhatsAppLink";
import { cta } from "./ui";

function PlanCard({ plan }: { plan: Plan }) {
  const savings = savingsCents(plan);
  const single = plan.images === 1;
  const [reais, centavos] = formatBRL(plan.priceCents).replace("R$ ", "").split(",");

  return (
    <article
      className={cn(
        "relative flex h-full flex-col border bg-card p-6 transition-all duration-500 hover:-translate-y-1 sm:p-8",
        plan.featured ? "border-gold shadow-elegant" : "border-border hover:border-gold/60",
      )}
    >
      {plan.featured ? (
        <p className="absolute -top-3 left-6 bg-gold px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-ink sm:left-8">
          Mais escolhido
        </p>
      ) : null}
      <p className="eyebrow">{plan.tagline}</p>
      <h3 className="mt-3 text-3xl">{plan.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {single ? "1 imagem" : `${plan.images} imagens`}
      </p>

      <p className="mt-6 flex items-baseline gap-1 font-display" aria-label={formatBRL(plan.priceCents)}>
        <span className="text-xl text-muted-foreground">R$</span>
        <span className="text-6xl leading-none">{reais}</span>
        <span className="text-2xl">,{centavos}</span>
      </p>

      <dl className="mt-5 space-y-2 border-y border-border py-4 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Valor por imagem</dt>
          <dd className="font-medium">{formatBRL(pricePerImageCents(plan))}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Economia</dt>
          <dd className={cn("font-medium", savings > 0 && "text-gold")}>
            {savings > 0 ? formatBRL(savings) : "—"}
          </dd>
        </div>
      </dl>

      <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
        {PLAN_INCLUDES.map((item) => (
          <li key={item} className="flex gap-3">
            <Check className="mt-0.5 size-4 shrink-0 text-gold" />
            {item}
          </li>
        ))}
      </ul>

      <WhatsAppLink
        message={MESSAGES.plan(plan)}
        label={single ? "Quero esta imagem — Imagem Individual" : `Quero este combo — ${plan.name}`}
        className={cn(cta({ variant: plan.featured ? "gold" : "outline", full: true }), "mt-8")}
      >
        <WhatsAppIcon />
        {single ? "Quero esta imagem" : "Quero este combo"}
      </WhatsAppLink>
    </article>
  );
}

export function Pricing() {
  return (
    <>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {PLANS.map((plan, i) => (
          <Reveal key={plan.id} delay={(i % 3) * 90}>
            <PlanCard plan={plan} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-7 flex flex-col gap-6 border border-border p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Projeto personalizado</p>
          <h3 className="mt-3 text-3xl">Uma ideia que não cabe em um combo?</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Conte o que você imagina e receba um orçamento sob medida pelo WhatsApp.
          </p>
        </div>
        <Link to="/orcamento" className={cta({ variant: "gold" })}>
          Solicitar orçamento
        </Link>
      </Reveal>

      <p className="mt-6 text-sm text-muted-foreground">
        A economia compara cada combo com a compra das mesmas imagens avulsas a R$ 9,90.{" "}
        {PRICING_NOTE}
      </p>
    </>
  );
}
