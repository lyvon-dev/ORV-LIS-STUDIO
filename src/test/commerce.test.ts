import { describe, expect, it } from "vitest";

import { PLANS, formatBRL, pricePerImageCents, savingsCents } from "@/config/pricing";
import { buildQuoteMessage, quoteSchema, type QuoteInput } from "@/lib/quote";
import { MESSAGES, whatsappUrl } from "@/lib/whatsapp";

const plan = (id: string) => {
  const found = PLANS.find((p) => p.id === id);
  if (!found) throw new Error(`plan ${id} missing`);
  return found;
};

const valid: QuoteInput = {
  name: "Maria Silva",
  phone: "(44) 99999-1234",
  category: "Casamentos",
  quantity: "5",
  style: "Romântico",
  scenery: "Palácio ao pôr do sol",
  idea: "Um retrato do casal na escadaria.",
  notes: "",
  consent: true,
};

describe("tabela de preços", () => {
  it("usa os valores definidos pelo estúdio", () => {
    expect(PLANS.map((p) => [p.images, formatBRL(p.priceCents)])).toEqual([
      [1, "R$ 9,90"],
      [3, "R$ 24,90"],
      [5, "R$ 39,90"],
      [10, "R$ 69,90"],
      [20, "R$ 119,90"],
      [30, "R$ 159,90"],
    ]);
  });

  it("calcula o valor por imagem de cada combo", () => {
    expect(PLANS.map((p) => formatBRL(pricePerImageCents(p)))).toEqual([
      "R$ 9,90",
      "R$ 8,30",
      "R$ 7,98",
      "R$ 6,99",
      "R$ 6,00",
      "R$ 5,33",
    ]);
  });

  it("calcula a economia frente à compra avulsa a R$ 9,90", () => {
    expect(savingsCents(plan("individual"))).toBe(0);
    expect(formatBRL(savingsCents(plan("essencial")))).toBe("R$ 4,80");
    expect(formatBRL(savingsCents(plan("premium")))).toBe("R$ 29,10");
    expect(formatBRL(savingsCents(plan("exclusivo")))).toBe("R$ 137,10");
  });

  it("destaca apenas o Combo Premium", () => {
    expect(PLANS.filter((p) => p.featured).map((p) => p.id)).toEqual(["premium"]);
  });
});

describe("WhatsApp", () => {
  it("abre o número comercial com a mensagem codificada", () => {
    const url = whatsappUrl("Olá! Quero 3 imagens & mais");
    expect(url.startsWith("https://wa.me/554497099880?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toBe("Olá! Quero 3 imagens & mais");
  });

  it("usa mensagens diferentes para imagem individual e combos", () => {
    expect(MESSAGES.plan(plan("individual"))).toContain("1 imagem individual (R$ 9,90)");
    expect(MESSAGES.plan(plan("premium"))).toContain("Combo Premium: 10 imagens por R$ 69,90");
  });
});

describe("formulário de orçamento", () => {
  it("aceita um pedido completo e monta a mensagem organizada", () => {
    expect(quoteSchema.safeParse(valid).success).toBe(true);
    const message = buildQuoteMessage(valid);
    expect(message).toContain("*Nome:* Maria Silva");
    expect(message).toContain("*WhatsApp:* (44) 99999-1234");
    expect(message).toContain("*Categoria:* Casamentos");
    expect(message).toContain("*Quantidade de imagens:* 5");
    expect(message).not.toContain("Observações");
  });

  it("recusa telefone sem DDD, quantidade inválida e falta de consentimento", () => {
    expect(quoteSchema.safeParse({ ...valid, phone: "99999-1234" }).success).toBe(false);
    expect(quoteSchema.safeParse({ ...valid, quantity: "0" }).success).toBe(false);
    expect(quoteSchema.safeParse({ ...valid, quantity: "2,5" }).success).toBe(false);
    expect(quoteSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
    expect(quoteSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
  });
});
