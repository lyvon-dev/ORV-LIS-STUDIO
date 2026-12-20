import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Collection } from "@/config/collections";
import { SmartImage } from "./SmartImage";

export function CollectionCard({ collection, priority }: { collection: Collection; priority?: boolean }) {
  const cover = collection.photos[0];
  return (
    <article className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden bg-card">
      <SmartImage
        src={cover.src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        focus={cover.focus}
        priority={priority ?? false}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="absolute inset-0 -z-20 size-full transition-transform duration-[1400ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-card-fade" />
      <div className="absolute inset-x-0 top-0 -z-10 h-24 bg-linear-to-b from-background/70 to-transparent" />
      <div className="absolute left-5 top-5 flex items-center gap-3 text-foreground">
        <span className="font-display text-lg text-gold">{collection.number}</span>
        <span className="h-px w-8 bg-gold/70" />
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="text-3xl leading-tight text-foreground">{collection.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">{collection.description}</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 border-t border-foreground/20 pt-3">
          <Link
            to="/portfolio"
            search={{ colecao: collection.slug }}
            className="inline-flex min-h-11 items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:text-gold"
          >
            Conhecer coleção
            <ArrowUpRight className="size-4" />
          </Link>
          <Link
            to="/orcamento"
            search={{ categoria: collection.slug }}
            aria-label={`Solicitar orçamento — ${collection.name}`}
            className="inline-flex min-h-11 items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-soft"
          >
            Solicitar orçamento
          </Link>
        </div>
      </div>
    </article>
  );
}
