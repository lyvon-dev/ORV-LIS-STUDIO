import type { ReactNode } from "react";

import { whatsappUrl } from "@/lib/whatsapp";

/** Link real para o WhatsApp comercial com a mensagem já preenchida. */
export function WhatsAppLink({
  message,
  className,
  children,
  label,
}: {
  message: string;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
    >
      {children}
    </a>
  );
}
