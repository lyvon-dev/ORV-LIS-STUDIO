import { Download, MousePointerClick, PenLine, Sparkles } from "lucide-react";

import { Reveal } from "./Reveal";

const STEPS = [
  { n: "01", title: "Escolha", text: "Selecione a categoria do seu ensaio.", icon: MousePointerClick },
  {
    n: "02",
    title: "Personalize",
    text: "Envie sua ideia, referências e as fotografias necessárias.",
    icon: PenLine,
  },
  {
    n: "03",
    title: "Criação",
    text: "A ORVÉLIS desenvolve a imagem com inteligência artificial.",
    icon: Sparkles,
  },
  {
    n: "04",
    title: "Entrega",
    text: "O material digital é entregue conforme o pacote contratado.",
    icon: Download,
  },
];

export function HowItWorks() {
  return (
    <ol className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
      {STEPS.map((step, i) => (
        <li key={step.n} className="bg-background">
          <Reveal delay={i * 100} className="flex h-full flex-col p-7 sm:p-9">
            <div className="flex items-center justify-between">
              <span className="font-display text-6xl leading-none text-gold">{step.n}</span>
              <step.icon className="size-6 text-muted-foreground" strokeWidth={1.25} aria-hidden="true" />
            </div>
            <h3 className="mt-8 text-3xl">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
