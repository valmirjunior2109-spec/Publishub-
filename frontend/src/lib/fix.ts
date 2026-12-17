/**
 * Publishub Fix: o pivô de dezembro de 2026. "Seu app feito com IA quebrou em produção? Eu conserto."
 * Pagamento único, preço fixo, entrega em até 48 horas e reembolso integral se não resolver.
 * A validação é só por cliente pagante: nada de lista nem pedido grátis.
 *
 * Constantes que o navegador e o servidor dividem (nada de segredo). O preço mora aqui, num lugar só:
 * a página, o Checkout (price_data) e os termos leem daqui.
 */

/** O metadata que separa estes pagamentos de qualquer outra compra da mesma conta do Stripe. */
export const FIX_PRODUCT = "publishub_fix";

export const FIX_PATH = "/fix";
export const FIX_SUCCESS_PATH = "/fix/success";

/** O preço por problema, em centavos. */
export const FIX_PRICE = { amount: 14900, currency: "usd" } as const;

/** Em quantas horas o conserto é entregue depois do pagamento, e quantos problemas um pedido cobre. */
export const FIX_TERMS = { hours: 48, problems: 1 } as const;

export const FIX_PROBLEM_MAX = 2000;

/** Onde o app foi feito. "other" cobre o resto. */
export const FIX_PLATFORMS = ["lovable", "bolt", "v0", "replit", "cursor", "claude-code", "codex", "other"] as const;
export type FixPlatform = (typeof FIX_PLATFORMS)[number];

export const FIX_PLATFORM_LABELS: Record<FixPlatform, string> = {
  lovable: "Lovable",
  bolt: "Bolt",
  v0: "v0",
  replit: "Replit",
  cursor: "Cursor",
  "claude-code": "Claude Code",
  codex: "Codex",
  other: "Other / Outro",
};

export function formatFixPrice(locale: "en" | "pt" = "en"): string {
  return new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", {
    style: "currency",
    currency: FIX_PRICE.currency.toUpperCase(),
    minimumFractionDigits: FIX_PRICE.amount % 100 === 0 ? 0 : 2,
  }).format(FIX_PRICE.amount / 100);
}
