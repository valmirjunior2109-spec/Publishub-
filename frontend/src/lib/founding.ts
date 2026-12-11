/**
 * Founding Customers: a assinatura paga da Publishub. Constantes que o navegador e o servidor dividem
 * (nada de segredo: o id de um preço do Stripe é público, ele aparece no próprio Checkout).
 */

/** O metadata que separa estas assinaturas de qualquer outra compra da mesma conta do Stripe. */
export const FOUNDING_CUSTOMERS_PRODUCT = "founding_customers";

/** O preço recorrente do Stripe. STRIPE_FOUNDING_CUSTOMERS_PRICE_ID troca sem mexer no código (ex.: modo de teste). */
export const DEFAULT_FOUNDING_CUSTOMERS_PRICE_ID = "price_1UaLsA2cdYlX3v8aM3XWVcLT";

/**
 * Os termos do Founding Customers, num lugar só (o card, o Checkout, a página de sucesso e /terms leem daqui).
 * Desde dezembro de 2026: sem verificação grátis nem lista de espera. Quem assina paga a mensalidade a partir do dia
 * em que assina, e a primeira mensalidade pode ser reembolsada a pedido em até REFUND_DAYS dias.
 * noticeDays vale só para as reservas do modelo anterior (cartão guardado, US$ 0 até o lançamento): elas são
 * avisadas pelo menos NOTICE_DAYS dias antes da primeira cobrança.
 *
 * spots: quantas vagas de Founding Customer existem. O serviço é manual até o produto automático lançar, então o
 * limite é real: /api/founding/spots conta assinaturas ativas (e reservas antigas) e o checkout recusa quando acabam.
 */
export const FOUNDING_TERMS = { noticeDays: 7, refundDays: 14, spots: 10 } as const;
export const FOUNDING_TERMS_ANCHOR = "founding-customers";

/**
 * O funil do Founding Customers, em três partes (dezembro de 2026, depois dos comentários no Indie Hackers):
 *   1. FOUNDING_HOW_STEPS: o que acontece depois de assinar. O fundador combina os fluxos por e-mail em até
 *      48 horas e manda o primeiro relatório com prints; depois, toda semana.
 *   2. FOUNDING_PERKS_NOW: o que a assinatura dá a partir do dia em que a pessoa assina (cobrada já, não "no lançamento").
 *   3. FOUNDING_PERKS_LAUNCH: o produto automático, que entra na mesma assinatura quando lançar.
 * O card da home e a página /founding leem daqui.
 */
export const FOUNDING_HOW_STEPS = [
  "You subscribe. Within 48 hours I email you to set up the flows that matter most. A call is optional.",
  "I test those flows by hand on your live app, or on a preview URL if you prefer.",
  "You get a report with screenshots of every step, then a new check every week and an email whenever something breaks.",
] as const;

export const FOUNDING_HOW_STEPS_PT = [
  "Você assina. Em até 48 horas eu te mando um e-mail para combinar os fluxos que mais importam. A call é opcional.",
  "Eu testo esses fluxos à mão no seu app em produção, ou numa URL de preview, se preferir.",
  "Você recebe um relatório com prints de cada passo, depois uma nova verificação toda semana e um e-mail sempre que algo quebrar.",
] as const;

export const FOUNDING_PERKS_NOW = [
  "Up to 5 critical flows re-checked by hand every week, on production or a preview URL",
  "A re-check after any deploy you tell me about",
  "An email from me when something breaks, with screenshots and steps to reproduce",
  "The founding price, locked for as long as you stay",
] as const;

export const FOUNDING_PERKS_NOW_PT = [
  "Até 5 fluxos críticos verificados à mão toda semana, em produção ou numa URL de preview",
  "Uma nova verificação depois de cada deploy que você me avisar",
  "Um e-mail meu quando algo quebrar, com prints e os passos para reproduzir",
  "O preço de fundador, travado enquanto você continuar",
] as const;

export const FOUNDING_PERKS_LAUNCH = [
  "Hourly automated checks on your live app, read-only by default",
  "An alert when a flow breaks, only after it fails twice in a row",
  "Each run compared with your last working version",
  "No terminal or CI needed: works for Lovable, Bolt and v0 apps too",
] as const;

export const FOUNDING_PERKS_LAUNCH_PT = [
  "Verificação automática de hora em hora no app em produção, só leitura por padrão",
  "Um alerta quando um fluxo quebra, só depois de falhar duas vezes seguidas",
  "Cada execução comparada com a última versão que funcionava",
  "Sem terminal nem CI: funciona também para apps feitos no Lovable, Bolt e v0",
] as const;

/** A âncora de "Como funciona" na página /founding (o nome antigo, "free-check", segue valendo em links antigos). */
export const FREE_CHECK_ANCHOR = "free-check";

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
