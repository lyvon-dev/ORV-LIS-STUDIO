import { z } from "zod";

import { COLLECTIONS, STYLES } from "@/config/collections";

const collectionNames = COLLECTIONS.map((c) => c.name);

export const MAX_IMAGES = 100;

/** Só dígitos do telefone, sem o código do país quando informado. */
export function phoneDigits(value: string): string {
  const digits = value.replace(/\D/g, "");
  return digits.length > 11 && digits.startsWith("55") ? digits.slice(2) : digits;
}

export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Informe seu nome completo.")
    .max(100, "O nome deve ter até 100 caracteres."),
  phone: z
    .string()
    .trim()
    .refine((v) => {
      const d = phoneDigits(v);
      return (d.length === 10 || d.length === 11) && !d.startsWith("0");
    }, "Informe o WhatsApp com DDD, por exemplo (44) 99999-9999."),
  category: z
    .string()
    .refine((v) => collectionNames.includes(v), "Escolha a categoria do ensaio."),
  quantity: z
    .string()
    .trim()
    .refine((v) => /^\d+$/.test(v) && Number(v) >= 1 && Number(v) <= MAX_IMAGES, {
      message: `Informe uma quantidade entre 1 e ${MAX_IMAGES}.`,
    }),
  style: z
    .string()
    .refine((v) => (STYLES as readonly string[]).includes(v), "Escolha o estilo artístico."),
  scenery: z
    .string()
    .trim()
    .min(3, "Descreva o cenário desejado.")
    .max(200, "O cenário deve ter até 200 caracteres."),
  idea: z
    .string()
    .trim()
    .min(10, "Conte um pouco mais sobre a sua ideia (mínimo de 10 caracteres).")
    .max(800, "A descrição deve ter até 800 caracteres."),
  notes: z.string().trim().max(500, "As observações devem ter até 500 caracteres."),
  consent: z
    .boolean()
    .refine((v) => v, "Para continuar, autorize o uso dos dados e aceite a Política de Privacidade."),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteField = keyof QuoteInput;

export function formatPhone(value: string): string {
  const d = phoneDigits(value);
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return value.trim();
}

/** Mensagem organizada que o cliente revisa e envia pelo WhatsApp. */
export function buildQuoteMessage(input: QuoteInput): string {
  const lines = [
    "Olá! Conheci a ORVÉLIS STUDIO pelo site e gostaria de solicitar um orçamento.",
    "",
    "*SOLICITAÇÃO DE ORÇAMENTO*",
    `*Nome:* ${input.name.trim()}`,
    `*WhatsApp:* ${formatPhone(input.phone)}`,
    `*Categoria:* ${input.category}`,
    `*Quantidade de imagens:* ${Number(input.quantity)}`,
    `*Estilo artístico:* ${input.style}`,
    `*Cenário desejado:* ${input.scenery.trim()}`,
    `*Descrição da ideia:* ${input.idea.trim()}`,
  ];
  const notes = input.notes.trim();
  if (notes) lines.push(`*Observações:* ${notes}`);
  return lines.join("\n");
}
