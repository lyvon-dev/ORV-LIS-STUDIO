import { SITE } from "@/config/site";
import { formatBRL, type Plan } from "@/config/pricing";

/** Monta o link real do WhatsApp (wa.me) com a mensagem já preenchida. */
export function whatsappUrl(message: string, number: string = SITE.whatsappNumber): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const MESSAGES = {
  general:
    "Olá! Conheci a ORVÉLIS STUDIO pelo site e gostaria de conhecer os ensaios e os pacotes disponíveis.",
  question: "Olá! Conheci a ORVÉLIS STUDIO pelo site e tenho uma dúvida sobre os serviços.",
  collection: (name: string) =>
    `Olá! Conheci a ORVÉLIS STUDIO pelo site e gostaria de solicitar um orçamento para a coleção ${name}.`,
  plan: (plan: Plan) =>
    plan.images === 1
      ? `Olá! Conheci a ORVÉLIS STUDIO pelo site e quero contratar 1 imagem individual (${formatBRL(plan.priceCents)}).`
      : `Olá! Conheci a ORVÉLIS STUDIO pelo site e quero contratar o ${plan.name}: ${plan.images} imagens por ${formatBRL(plan.priceCents)}.`,
};
