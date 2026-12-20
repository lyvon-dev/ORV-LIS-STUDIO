import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

import { SITE } from "@/config/site";
import { MESSAGES } from "@/lib/whatsapp";
import { NAV, NavLink } from "./Header";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppLink } from "./WhatsAppLink";
import { container } from "./ui";

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className={`${container} py-16 sm:py-20`}>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug">{SITE.slogan}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Estúdio digital de fotografias artísticas personalizadas, criadas com inteligência
              artificial e direção artística.
            </p>
          </div>

          <nav aria-label="Rodapé">
            <p className="eyebrow">Navegação</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {NAV.map((item) => (
                <li key={item.label}>
                  <NavLink item={item} className={linkClass} />
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Atendimento</p>
            <ul className="mt-4">
              <li>
                <WhatsAppLink message={MESSAGES.general} className={`${linkClass} gap-3`}>
                  <WhatsAppIcon className="size-4 text-gold" />
                  WhatsApp {SITE.whatsappDisplay}
                </WhatsAppLink>
              </li>
              {SITE.instagramUrl ? (
                <li>
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} gap-3`}
                  >
                    <Instagram className="size-4 text-gold" />
                    Instagram
                  </a>
                </li>
              ) : null}
              <li>
                <Link to="/privacidade" className={linkClass}>
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link to="/termos" className={linkClass}>
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-14 opacity-40" />
        <div className="mt-8 flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ORVÉLIS STUDIO. Todos os direitos reservados.</p>
          <p className="font-display text-base italic">{SITE.signature}</p>
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          As fotografias exibidas neste site são exemplos artísticos criados com inteligência
          artificial para demonstrar estilos e coleções. Não retratam clientes nem sessões
          presenciais.
        </p>
      </div>
    </footer>
  );
}
