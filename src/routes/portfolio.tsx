import { createFileRoute, Link } from "@tanstack/react-router";

import { Gallery } from "@/components/site/Gallery";
import { PageHero } from "@/components/site/PageHero";
import { container, cta } from "@/components/site/ui";
import { ALL_PHOTOS, COLLECTIONS, findCollection } from "@/config/collections";
import { cn } from "@/lib/utils";

const TITLE = "Portfólio | ORVÉLIS STUDIO";
const DESCRIPTION =
  "Galeria de exemplos artísticos criados com inteligência artificial pela ORVÉLIS STUDIO. Filtre por coleção e amplie as imagens.";

export const Route = createFileRoute("/portfolio")({
  validateSearch: (search: Record<string, unknown>): { colecao?: string } => {
    const value = search["colecao"];
    return typeof value === "string" && findCollection(value) ? { colecao: value } : {};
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
  component: PortfolioPage,
});

const chip =
  "inline-flex min-h-11 shrink-0 items-center border px-4 text-[0.6875rem] font-medium uppercase tracking-[0.18em] transition-colors";

function PortfolioPage() {
  const { colecao } = Route.useSearch();
  const active = findCollection(colecao);
  const photos = active ? active.photos : ALL_PHOTOS;
  const chipClass = (on: boolean) =>
    cn(
      chip,
      on
        ? "border-gold bg-gold text-ink"
        : "border-border text-muted-foreground hover:border-gold hover:text-gold",
    );

  return (
    <>
      <PageHero eyebrow="Portfólio" title="Exemplos artísticos.">
        <p>
          Imagens demonstrativas criadas com inteligência artificial para apresentar estilos e
          coleções. Não são trabalhos realizados para clientes.
        </p>
      </PageHero>

      <div className={`${container} py-10 sm:py-14`}>
        <nav aria-label="Filtrar por coleção">
          <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:px-0">
            <li>
              <Link
                to="/portfolio"
                search={{}}
                resetScroll={false}
                aria-current={active ? undefined : "true"}
                className={chipClass(!active)}
              >
                Todas
              </Link>
            </li>
            {COLLECTIONS.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/portfolio"
                  search={{ colecao: c.slug }}
                  resetScroll={false}
                  aria-current={active?.slug === c.slug ? "true" : undefined}
                  className={chipClass(active?.slug === c.slug)}
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {active ? `${active.name} — ${active.description}` : "Todas as coleções"} · {photos.length}{" "}
          imagens
        </p>

        <Gallery key={active?.slug ?? "todas"} photos={photos} className="mt-8" />

        <div className="mt-14 flex flex-col items-start gap-5 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl font-display text-3xl leading-tight">
            Gostou de um estilo? Peça o seu orçamento.
          </p>
          <Link
            to="/orcamento"
            search={active ? { categoria: active.slug } : {}}
            className={cta({ variant: "gold" })}
          >
            Solicitar orçamento
          </Link>
        </div>
      </div>
    </>
  );
}
