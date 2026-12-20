import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { findCollection, type Photo } from "@/config/collections";
import { cn } from "@/lib/utils";
import { SmartImage } from "./SmartImage";

const navButton =
  "flex size-12 cursor-pointer items-center justify-center border border-foreground/30 bg-background/70 text-foreground transition-colors hover:border-gold hover:text-gold";

/** Grade editorial com visualização ampliada (fecha por botão, ESC ou clique fora). */
export function Gallery({ photos, className }: { photos: Photo[]; className?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : photos[index];

  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  return (
    <>
      <ul className={cn("columns-2 gap-3 sm:gap-4 lg:columns-3", className)}>
        {photos.map((photo, i) => (
          <li key={photo.id} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ampliar imagem: ${photo.alt}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-card"
            >
              <SmartImage
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end justify-between bg-card-fade p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4">
                <span className="text-left text-[0.625rem] font-medium uppercase tracking-[0.2em] text-foreground">
                  {findCollection(photo.collection)?.name}
                </span>
                <Expand className="size-4 text-gold" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={current !== undefined} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-background/95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
          <Dialog.Content
            aria-describedby={undefined}
            onClick={(e) => e.target === e.currentTarget && setIndex(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-8"
          >
            {current ? (
              <>
                <Dialog.Close aria-label="Fechar imagem" className={cn(navButton, "absolute right-4 top-4 z-10")}>
                  <X className="size-5" />
                </Dialog.Close>
                <img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className="max-h-[72dvh] w-auto max-w-full object-contain shadow-elegant animate-in fade-in-0 duration-500"
                />
                <div className="flex w-full max-w-3xl items-center justify-between gap-4">
                  <button type="button" onClick={() => step(-1)} aria-label="Imagem anterior" className={navButton}>
                    <ChevronLeft className="size-5" />
                  </button>
                  <div className="min-w-0 text-center">
                    <Dialog.Title className="font-display text-xl">
                      {findCollection(current.collection)?.name}
                    </Dialog.Title>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {current.alt} · Exemplo artístico criado com IA
                    </p>
                  </div>
                  <button type="button" onClick={() => step(1)} aria-label="Próxima imagem" className={navButton}>
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
