import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { container, cta } from "@/components/site/ui";
import { COLLECTIONS } from "@/config/collections";
import { cn } from "@/lib/utils";

const TITLE = "Coleções | ORVÉLIS STUDIO";
const DESCRIPTION =
  "Conheça as nove coleções da ORVÉLIS STUDIO: casamentos, casais, gestantes, aniversários, formaturas, infantis, retratos, família e bodas.";

export const Route = createFileRoute("/colecoes")({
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
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <>
      <PageHero eyebrow="Nove coleções oficiais" title="Uma coleção para cada história.">
        <p>
          Cada coleção tem linguagem própria. As imagens abaixo são exemplos artísticos criados com
          inteligência artificial.
        </p>
      </PageHero>

      <div className={container}>
        {COLLECTIONS.map((c, i) => {
          const [cover, wide, detail] = c.photos;
          const flip = i % 2 === 1;
          return (
            <section
              key={c.slug}
              id={c.slug}
              aria-labelledby={`titulo-${c.slug}`}
              className="grid items-center gap-8 border-b border-border py-14 last:border-b-0 sm:py-20 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal className={cn("grid grid-cols-5 gap-3 sm:gap-4", flip && "lg:order-2")}>
                <SmartImage
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  focus={cover.focus}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 30vw, 60vw"
                  className="col-span-3 row-span-2 aspect-[4/5] size-full"
                />
                <SmartImage
                  src={wide.src}
                  alt={wide.alt}
                  width={wide.width}
                  height={wide.height}
                  focus={wide.focus}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  className="col-span-2 aspect-square size-full"
                />
                <SmartImage
                  src={detail.src}
                  alt={detail.alt}
                  width={detail.width}
                  height={detail.height}
                  focus={detail.focus}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  className="col-span-2 aspect-square size-full"
                />
              </Reveal>

              <Reveal delay={120} className={cn(flip && "lg:order-1")}>
                <p className="flex items-center gap-4 font-display text-2xl text-gold">
                  {c.number}
                  <span className="h-px w-12 bg-gold/60" />
                </p>
                <h2 id={`titulo-${c.slug}`} className="mt-4 text-[2.5rem] leading-[1.05] sm:text-6xl">
                  {c.name}
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {c.description}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/portfolio"
                    search={{ colecao: c.slug }}
                    aria-label={`Conhecer coleção — ${c.name}`}
                    className={cta({ variant: "outline" })}
                  >
                    Conhecer coleção
                    <ArrowUpRight />
                  </Link>
                  <Link
                    to="/orcamento"
                    search={{ categoria: c.slug }}
                    aria-label={`Solicitar orçamento — ${c.name}`}
                    className={cta({ variant: "gold" })}
                  >
                    Solicitar orçamento
                  </Link>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>
    </>
  );
}
