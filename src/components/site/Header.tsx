import * as Dialog from "@radix-ui/react-dialog";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { cta } from "./ui";

type NavItem = {
  label: string;
  to: "/" | "/colecoes" | "/portfolio" | "/orcamento";
  hash?: string;
};

export const NAV: NavItem[] = [
  { label: "Início", to: "/" },
  { label: "Coleções", to: "/colecoes" },
  { label: "Portfólio", to: "/portfolio" },
  { label: "Como funciona", to: "/", hash: "como-funciona" },
  { label: "Investimento", to: "/", hash: "investimento" },
  { label: "Sobre", to: "/", hash: "sobre" },
  { label: "Contato", to: "/orcamento" },
];

export function NavLink({
  item,
  className,
  onNavigate,
}: {
  item: NavItem;
  className?: string;
  onNavigate?: () => void;
}) {
  const props = {
    to: item.to,
    className,
    ...(item.hash ? { hash: item.hash } : {}),
    ...(onNavigate ? { onClick: onNavigate } : {}),
  };
  return (
    <Link {...props} activeOptions={{ exact: true, includeHash: true }}>
      {item.label}
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-all duration-500",
        overHero ? "border-transparent" : "glass border-border",
      )}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-3 focus:text-sm focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link to="/" aria-label="ORVÉLIS STUDIO — página inicial" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {NAV.map((item) => (
              <li key={item.label}>
                <NavLink
                  item={item}
                  className="relative py-2 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-foreground/80 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 aria-[current=page]:text-gold"
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/orcamento" className={cn(cta({ variant: "gold" }), "hidden min-h-11 px-5 sm:inline-flex")}>
            Solicitar orçamento
          </Link>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              aria-label="Abrir menu"
              className="flex size-12 cursor-pointer items-center justify-center border border-foreground/25 text-foreground transition-colors hover:border-gold hover:text-gold xl:hidden"
            >
              <Menu className="size-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-background/80 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto border-l border-border bg-background px-6 pb-8 pt-4 shadow-elegant data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right"
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="eyebrow">Menu</Dialog.Title>
                  <Dialog.Close
                    aria-label="Fechar menu"
                    className="flex size-12 cursor-pointer items-center justify-center border border-foreground/25 transition-colors hover:border-gold hover:text-gold"
                  >
                    <X className="size-5" />
                  </Dialog.Close>
                </div>
                <nav aria-label="Navegação do menu" className="mt-6">
                  <ul>
                    {NAV.map((item) => (
                      <li key={item.label} className="border-b border-border">
                        <NavLink
                          item={item}
                          onNavigate={() => setOpen(false)}
                          className="flex min-h-14 items-center justify-between font-display text-2xl transition-colors hover:text-gold aria-[current=page]:text-gold"
                        />
                      </li>
                    ))}
                  </ul>
                </nav>
                <Link
                  to="/orcamento"
                  onClick={() => setOpen(false)}
                  className={cn(cta({ variant: "gold", full: true }), "mt-8")}
                >
                  Solicitar orçamento
                </Link>
                <p className="mt-auto pt-10 font-display text-lg italic text-muted-foreground">
                  Imagination becomes art.
                </p>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
