import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { WhatsAppFloat } from "../components/site/WhatsAppFloat";
import { SITE } from "../config/site";
import { reportLovableError } from "../lib/lovable-error-reporting";

const actionClass =
  "inline-flex min-h-12 items-center justify-center bg-gold px-6 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:bg-gold-soft";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5 pt-20">
      <div className="max-w-md text-center">
        <p className="eyebrow">Erro 404</p>
        <h1 className="mt-4 text-5xl text-foreground">Página não encontrada</h1>
        <p className="mt-4 text-base text-muted-foreground">
          O endereço que você procura não existe ou foi movido.
        </p>
        <div className="mt-8">
          <Link to="/" className={actionClass}>
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <h1 className="text-4xl text-foreground">Esta página não carregou</h1>
        <p className="mt-4 text-base text-muted-foreground">
          Algo deu errado do nosso lado. Tente novamente ou volte ao início.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={`${actionClass} cursor-pointer`}
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex min-h-12 items-center justify-center border border-foreground/35 px-6 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

const TITLE = "ORVÉLIS STUDIO | Fotografias Artísticas com Inteligência Artificial";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  slogan: SITE.slogan,
  description: SITE.description,
  areaServed: "BR",
  priceRange: "R$",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${SITE.whatsappNumber}`,
    availableLanguage: "Portuguese",
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0B0B0D" },
      { title: TITLE },
      { name: "description", content: SITE.description },
      { name: "author", content: SITE.name },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: SITE.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(STRUCTURED_DATA) }],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </QueryClientProvider>
  );
}
