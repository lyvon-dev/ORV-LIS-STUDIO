/**
 * Tabela de preços da ORVÉLIS STUDIO.
 * Para alterar um valor, edite `priceCents` (em centavos: R$ 24,90 = 2490).
 * O valor por imagem e a economia são calculados automaticamente.
 */
export interface Plan {
  id: string;
  name: string;
  images: number;
  priceCents: number;
  tagline: string;
  featured?: boolean;
}

/** Preço de uma imagem avulsa, base para o cálculo da economia. */
export const SINGLE_IMAGE_PRICE_CENTS = 990;

export const PLANS: Plan[] = [
  {
    id: "individual",
    name: "Imagem Individual",
    images: 1,
    priceCents: SINGLE_IMAGE_PRICE_CENTS,
    tagline: "Ideal para experimentar",
  },
  { id: "essencial", name: "Combo Essencial", images: 3, priceCents: 2490, tagline: "Um primeiro ensaio" },
  {
    id: "especial",
    name: "Combo Especial",
    images: 5,
    priceCents: 3990,
    tagline: "Para contar uma história",
  },
  {
    id: "premium",
    name: "Combo Premium",
    images: 10,
    priceCents: 6990,
    tagline: "Um ensaio completo",
    featured: true,
  },
  {
    id: "profissional",
    name: "Combo Profissional",
    images: 20,
    priceCents: 11990,
    tagline: "Vários cenários e estilos",
  },
  {
    id: "exclusivo",
    name: "Combo Exclusivo",
    images: 30,
    priceCents: 15990,
    tagline: "A coleção mais ampla",
  },
];

export const PRICING_NOTE =
  "Os valores, quantidades e condições serão confirmados antes da contratação.";

export const PLAN_INCLUDES = [
  "Categoria, estilo e cenário à sua escolha",
  "Criação com inteligência artificial e direção artística",
  "Atendimento pelo WhatsApp",
  "Entrega digital",
];

/** Valor por imagem, em centavos, arredondado ao centavo. */
export function pricePerImageCents(plan: Plan): number {
  return Math.round(plan.priceCents / plan.images);
}

/** Economia em centavos frente à compra das mesmas imagens avulsas. */
export function savingsCents(plan: Plan): number {
  return Math.max(0, plan.images * SINGLE_IMAGE_PRICE_CENTS - plan.priceCents);
}

export function formatBRL(cents: number): string {
  const reais = Math.floor(cents / 100).toLocaleString("pt-BR");
  const centavos = String(cents % 100).padStart(2, "0");
  return `R$ ${reais},${centavos}`;
}
