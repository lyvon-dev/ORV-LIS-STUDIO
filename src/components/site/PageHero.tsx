import type { ReactNode } from "react";

import { container } from "./ui";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-border pb-12 pt-32 sm:pb-16 sm:pt-40 lg:pt-48">
      <div className={container}>
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1
          className="mt-5 max-w-4xl animate-rise text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "120ms" }}
        >
          {title}
        </h1>
        {children ? (
          <div
            className="mt-6 max-w-2xl animate-rise text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}
