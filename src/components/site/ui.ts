import { cva } from "class-variance-authority";

/** Botões e links de ação da marca. */
export const cta = cva(
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 px-6 py-3 text-center text-[0.6875rem] font-medium uppercase tracking-[0.22em] transition-all duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gold: "bg-gold text-ink hover:bg-gold-soft hover:shadow-[0_10px_40px_-12px_var(--gold)]",
        outline:
          "border border-foreground/35 text-foreground hover:border-gold hover:text-gold",
        solid: "bg-primary text-primary-foreground hover:opacity-90",
        whatsapp: "bg-whatsapp text-whatsapp-foreground hover:brightness-110",
        ghost: "min-h-11 px-0 text-gold hover:gap-4",
      },
      full: { true: "w-full", false: "" },
    },
    defaultVariants: { variant: "gold", full: false },
  },
);

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";
export const section = "py-20 sm:py-28 lg:py-32";
