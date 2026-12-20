import type { ReactNode } from "react";

import { PageHero } from "./PageHero";
import { container } from "./ui";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Informações legais" title={title}>
        <p>Última atualização: {updated}</p>
      </PageHero>
      <div className={`${container} py-14 sm:py-20`}>
        <div className="max-w-3xl space-y-12">{children}</div>
      </div>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}
