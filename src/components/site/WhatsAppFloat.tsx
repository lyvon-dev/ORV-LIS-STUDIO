import { useEffect, useState } from "react";

import { MESSAGES } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WhatsAppLink } from "./WhatsAppLink";

/** Botão flutuante do WhatsApp. Sai da frente enquanto o visitante preenche um formulário. */
export function WhatsAppFloat() {
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const inForm = (target: EventTarget | null) =>
      target instanceof HTMLElement && target.closest("form") !== null;
    const onFocusIn = (e: FocusEvent) => setTyping(inForm(e.target));
    const onFocusOut = () => setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return (
    <WhatsAppLink
      message={MESSAGES.general}
      label="Falar com a ORVÉLIS STUDIO pelo WhatsApp"
      className={cn(
        "group fixed bottom-4 right-4 z-40 flex h-14 items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-elegant animate-soft-pulse transition-all duration-300 hover:brightness-110 sm:bottom-6 sm:right-6",
        typing && "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 group-hover:max-w-48 group-hover:pl-6 group-focus-visible:max-w-48 group-focus-visible:pl-6 lg:block">
        Fale conosco
      </span>
      <span className="flex size-14 items-center justify-center">
        <WhatsAppIcon className="size-7" />
      </span>
    </WhatsAppLink>
  );
}
