/**
 * Founding Customers: a assinatura paga da Publishub. Constantes que o navegador e o servidor dividem
 * (nada de segredo: o id de um preço do Stripe é público, ele aparece no próprio Checkout).
 */

/** O metadata que separa estas assinaturas de qualquer outra compra da mesma conta do Stripe. */
export const FOUNDING_CUSTOMERS_PRODUCT = "founding_customers";

/** O preço recorrente do Stripe. STRIPE_FOUNDING_CUSTOMERS_PRICE_ID troca sem mexer no código (ex.: modo de teste). */
export const DEFAULT_FOUNDING_CUSTOMERS_PRICE_ID = "price_1UaLsA2cdYlX3v8aM3XWVcLT";

/**
 * Os termos do modelo pré-lançamento, num lugar só (o card, o Checkout, a página de sucesso e /terms leem daqui).
 * Hoje nada é cobrado: o cartão fica guardado no Stripe. No lançamento, avisamos por e-mail pelo menos
 * NOTICE_DAYS dias antes da primeira cobrança; quem desistir antes não paga nada. Depois disso, a primeira
 * mensalidade pode ser reembolsada a pedido em até REFUND_DAYS dias.
 *
 * spots: quantas vagas de Founding Customer existem. O "agora" é trabalho manual do fundador, então o limite
 * é real: /api/founding/spots conta as reservas e o checkout recusa quando acabam.
 */
export const FOUNDING_TERMS = { noticeDays: 7, refundDays: 14, spots: 10 } as const;
export const FOUNDING_TERMS_ANCHOR = "founding-customers";

/**
 * O que um Founding Customer recebe, em duas partes. "Agora" é feito à mão pelo fundador desde a semana da
 * reserva: é o que faz a vaga valer algo antes de o produto existir. "No lançamento" é o produto automático.
 * O card da home e a página /founding leem daqui.
 */
export const FOUNDING_PERKS_NOW = [
  "A 20-minute call with the founder to map the 5 flows in your app that must never break",
  "Those flows tested by hand on your live app, with a report and screenshots, the same week",
  "A re-check every week, and after any deploy you tell me about, until launch",
  "A personal email from me if something breaks, with what failed and how to reproduce it",
] as const;

export const FOUNDING_PERKS_NOW_PT = [
  "Uma call de 20 minutos com o fundador para mapear os 5 fluxos do seu app que nunca podem quebrar",
  "Esses fluxos testados à mão no seu app em produção, com relatório e prints, na mesma semana",
  "Uma nova verificação toda semana, e depois de cada deploy que você me avisar, até o lançamento",
  "Um e-mail meu se algo quebrar, com o que falhou e como reproduzir",
] as const;

export const FOUNDING_PERKS_LAUNCH = [
  "Hourly automated checks on your live app, read-only by default",
  "An alert when a flow breaks, only after it fails twice in a row",
  "Each run compared with your last working version",
  "No terminal or CI needed: works for Lovable, Bolt and v0 apps too",
  "The founding price, locked for as long as you stay",
] as const;

export const FOUNDING_PERKS_LAUNCH_PT = [
  "Verificação automática de hora em hora no app em produção, só leitura por padrão",
  "Um alerta quando um fluxo quebra, só depois de falhar duas vezes seguidas",
  "Cada execução comparada com a última versão que funcionava",
  "Sem terminal nem CI: funciona também para apps feitos no Lovable, Bolt e v0",
  "O preço de fundador, travado enquanto você continuar",
] as const;

/** Onde mora o núcleo open source. */
export const STILLWORKS_URL = "https://github.com/valmirjunior2109-spec/stillworks";

/** O link do stillworks a partir do site, com a origem marcada (utm_content diz de qual botão veio). */
export function stillworksLink(content: string): string {
  return `${STILLWORKS_URL}?${new URLSearchParams({ utm_source: "publishub", utm_medium: "site", utm_campaign: "stillworks", utm_content: content })}`;
}

/** A página dedicada do Founding Customers (/founding e /pt/founding). */
export const FOUNDING_PATH = "/founding";

export const PAYMENT_SUCCESS_PATH = "/payment/success";
export const PRICING_ANCHOR = "pricing";

export interface FoundingPrice {
  /** em centavos */
  amount: number;
  currency: string;
  // day, week, month ou year (o Stripe pode acrescentar outros no futuro)
  interval: string;
  intervalCount: number;
}

/** "$29" e "/month" (ou "/3 months"), no formato de quem lê em inglês. */
const INTERVAL_PT: Record<string, [string, string]> = { day: ["dia", "dias"], week: ["semana", "semanas"], month: ["mês", "meses"], year: ["ano", "anos"] };

export function formatFoundingPrice(price: FoundingPrice, locale: "en" | "pt" = "en"): { amount: string; per: string } {
  const amount = new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", {
    style: "currency",
    currency: price.currency.toUpperCase(),
    minimumFractionDigits: price.amount % 100 === 0 ? 0 : 2,
  }).format(price.amount / 100);
  if (locale === "pt") {
    const [one, many] = INTERVAL_PT[price.interval] ?? [price.interval, price.interval];
    return { amount, per: price.intervalCount === 1 ? `/${one}` : `/${price.intervalCount} ${many}` };
  }
  const per = price.intervalCount === 1 ? `/${price.interval}` : `/${price.intervalCount} ${price.interval}s`;
  return { amount, per };
}
