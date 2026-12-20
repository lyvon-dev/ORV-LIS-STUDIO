import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gem, HeartHandshake, Palette, Sparkles } from "lucide-react";

import heroTall from "@/assets/photos/hero-tall.webp";
import heroWide from "@/assets/photos/hero-wide.webp";
import sobre from "@/assets/photos/sobre.webp";
import { CollectionCard } from "@/components/site/CollectionCard";
import { Faq } from "@/components/site/Faq";
import { Gallery } from "@/components/site/Gallery";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Pricing } from "@/components/site/Pricing";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SmartImage } from "@/components/site/SmartImage";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { container, cta, section } from "@/components/site/ui";
import { COLLECTIONS } from "@/config/collections";
import { SITE } from "@/config/site";
import { MESSAGES } from "@/lib/whatsapp";

const TITLE = "ORVÉLIS STUDIO | Fotografias Artísticas com Inteligência Artificial";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: SITE.description },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: SITE.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const DIFFERENTIALS = [
  {
    icon: Palette,
    title: "Criação personalizada",
    text: "Cada imagem nasce da sua ideia, do seu cenário e do seu estilo.",
  },
  {
    icon: Gem,
    title: "Estética profissional",
    text: "Luz, composição e acabamento com direção artística.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento humanizado",
    text: "Você conversa com o estúdio pelo WhatsApp, do pedido à entrega.",
  },
  {
    icon: Sparkles,
    title: "Experiência exclusiva",
    text: "Um processo simples, digital e pensado para você.",
  },
];

// Uma seleção sem repetir as capas das coleções: alterna paisagem e retrato.
const SELECTION = COLLECTIONS.map((c, i) => c.photos[i % 2 === 0 ? 1 : 2]);

function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <picture>
        <source media="(min-width: 768px)" srcSet={heroWide} width={1792} height={1008} />
        <img
          src={heroTall}
          alt="Noivos de mãos dadas diante de um palácio histórico europeu ao entardecer"
          width={1008}
          height={1792}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 -z-20 size-full animate-slow-zoom object-cover object-[58%_center] md:object-center"
        />
      </picture>
      <div className="absolute inset-0 -z-10 bg-veil" />
      <div className="absolute inset-y-0 left-0 -z-10 hidden w-3/5 bg-linear-to-r from-background/75 to-transparent md:block" />

      <div className={`${container} pb-24 pt-32 sm:pb-28`}>
        <div className="max-w-[35rem] drop-shadow-[0_2px_14px_var(--ink)]">
          <p className="eyebrow animate-rise">{SITE.slogan}</p>
          <h1
            className="mt-5 animate-rise text-[2.75rem] leading-[0.98] sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "150ms" }}
          >
            Suas histórias merecem ser <em className="text-gold">eternizadas.</em>
          </h1>
          <p
            className="mt-6 max-w-lg animate-rise text-base leading-relaxed text-foreground/85 sm:text-lg"
            style={{ animationDelay: "300ms" }}
          >
            Transformamos ideias e momentos especiais em fotografias extraordinárias, com
            inteligência artificial, criatividade e direção artística.
          </p>
          <div
            className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "450ms" }}
          >
            <Link to="/colecoes" className={cta({ variant: "gold" })}>
              Explorar coleções
              <ArrowRight />
            </Link>
            <Link to="/orcamento" className={cta({ variant: "outline" })}>
              Solicitar orçamento
            </Link>
          </div>
        </div>
      </div>

      <a
        href="#estudio"
        aria-label="Rolar para conhecer o estúdio"
        className="absolute bottom-0 left-1/2 hidden h-20 w-11 -translate-x-1/2 justify-center sm:flex"
      >
        <span className="h-full w-px animate-scroll-cue bg-gold" />
      </a>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />

      <section id="estudio" className={`theme-ivory ${section}`}>
        <div className={container}>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <SectionHeading eyebrow="O estúdio" title="Mais do que imagens. Histórias que permanecem." />
            <Reveal delay={120} className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                A ORVÉLIS STUDIO transforma imaginação em arte. Desenvolvemos fotografias artísticas
                personalizadas utilizando inteligência artificial, criatividade e direção visual,
                criando experiências únicas para pessoas que desejam transformar ideias em imagens
                extraordinárias.
              </p>
              <p className="border-l-2 border-gold pl-5 text-sm text-foreground">
                Nosso serviço é digital: as imagens são criadas com inteligência artificial a
                partir da sua ideia e das suas referências. Não se trata de uma sessão fotográfica
                presencial.
              </p>
            </Reveal>
          </div>

          <ul className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIALS.map((d, i) => (
              <li key={d.title} className="bg-background">
                <Reveal delay={i * 90} className="h-full p-7">
                  <d.icon className="size-7 text-gold" strokeWidth={1.25} aria-hidden="true" />
                  <h3 className="mt-6 text-2xl">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="colecoes" className={section}>
        <div className={container}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Nove coleções oficiais" title="Uma coleção para cada história.">
              <p>Escolha o tema do seu ensaio e veja exemplos artísticos de cada coleção.</p>
            </SectionHeading>
            <Link to="/colecoes" className={cta({ variant: "ghost" })}>
              Ver todas as coleções
              <ArrowRight />
            </Link>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {COLLECTIONS.map((collection, i) => (
              <Reveal key={collection.slug} delay={(i % 3) * 90}>
                <CollectionCard collection={collection} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className={`border-t border-border bg-card ${section}`}>
        <div className={container}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Portfólio" title="Exemplos artísticos do que podemos criar.">
              <p>
                Imagens demonstrativas criadas com inteligência artificial. Toque em uma imagem para
                ampliar.
              </p>
            </SectionHeading>
            <Link to="/portfolio" className={cta({ variant: "ghost" })}>
              Abrir o portfólio completo
              <ArrowRight />
            </Link>
          </div>
          <Gallery photos={SELECTION} className="mt-14" />
        </div>
      </section>

      <section id="como-funciona" className={`theme-ivory ${section}`}>
        <div className={container}>
          <SectionHeading eyebrow="Como funciona" title="Da ideia à imagem em quatro etapas." />
          <HowItWorks />
        </div>
      </section>

      <section id="investimento" className={section}>
        <div className={container}>
          <SectionHeading eyebrow="Investimento" title="Preços claros, a partir de R$ 9,90 por imagem.">
            <p>Quanto mais imagens no seu combo, menor o valor de cada uma.</p>
          </SectionHeading>
          <Pricing />
        </div>
      </section>

      <section id="sobre" className={`theme-ivory ${section}`}>
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
          <Reveal className="relative">
            <SmartImage
              src={sobre}
              alt="Mesa de direção de arte com impressões fotográficas, amostras de cor e uma câmera"
              width={1100}
              height={1375}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/5] w-full"
            />
            <div className="absolute -bottom-5 -right-3 hidden border border-gold bg-background px-6 py-5 sm:block lg:-right-8">
              <p className="font-display text-2xl italic">{SITE.signature}</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Sobre a marca" title="A arte de transformar imaginação em imagem.">
              <p>
                Na ORVÉLIS STUDIO, acreditamos que cada pessoa possui uma história única. Nosso
                trabalho é transformar ideias em experiências visuais, combinando criatividade,
                tecnologia e sensibilidade artística.
              </p>
            </SectionHeading>
            <Reveal delay={150} className="mt-9">
              <Link to="/orcamento" className={cta({ variant: "solid" })}>
                Solicitar orçamento
                <ArrowRight />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="perguntas" className={section}>
        <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20`}>
          <div>
            <SectionHeading eyebrow="Perguntas frequentes" title="Tudo o que você precisa saber." />
            <Reveal delay={120} className="mt-8">
              <WhatsAppLink message={MESSAGES.question} className={cta({ variant: "outline" })}>
                <WhatsAppIcon />
                Tirar uma dúvida
              </WhatsAppLink>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <Faq />
          </Reveal>
        </div>
      </section>

      <section id="contato" className="border-t border-border bg-card py-20 sm:py-28">
        <div className={`${container} text-center`}>
          <Reveal>
            <p className="eyebrow">Contato</p>
            <h2 className="mx-auto mt-5 max-w-3xl text-[2.35rem] leading-[1.05] sm:text-6xl">
              Vamos transformar sua ideia em <em className="text-gold">imagem?</em>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Preencha o pedido de orçamento ou fale direto com o estúdio pelo WhatsApp.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/orcamento" className={cta({ variant: "gold" })}>
                Solicitar orçamento
              </Link>
              <WhatsAppLink message={MESSAGES.general} className={cta({ variant: "outline" })}>
                <WhatsAppIcon />
                Falar pelo WhatsApp
              </WhatsAppLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
