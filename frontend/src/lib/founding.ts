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
 * Desde dezembro de 2026: a primeira verificação é grátis; quem assina paga a mensalidade a partir do dia em que
 * assina, e a primeira mensalidade pode ser reembolsada a pedido em até REFUND_DAYS dias.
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
 *   1. FOUNDING_FREE_STEPS: a primeira verificação, grátis e feita à mão. A pessoa manda a URL e os fluxos
 *      (a call é opcional) e recebe o relatório com prints em até 48 horas. Pedido via /api/verification-request.
 *   2. FOUNDING_PERKS_NOW: o que a assinatura dá a partir do dia em que a pessoa assina (cobrada já, não "no lançamento").
 *   3. FOUNDING_PERKS_LAUNCH: o produto automático, que entra na mesma assinatura quando lançar.
 * O card da home e a página /founding leem daqui.
 */
export const FOUNDING_FREE_STEPS = [
  "Send me your app's URL and the flows that matter most. A call is optional.",
  "I test those flows by hand on your live app, or on a preview URL if you prefer.",
  "Within 48 hours you get a report with screenshots of every step, and how to reproduce anything that failed.",
] as const;

export const FOUNDING_FREE_STEPS_PT = [
  "Você me manda a URL do seu app e os fluxos que mais importam. A call é opcional.",
  "Eu testo esses fluxos à mão no seu app em produção, ou numa URL de preview, se preferir.",
  "Em até 48 horas você recebe um relatório com prints de cada passo e como reproduzir o que falhou.",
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

/**
 * O prazo do plano de fundador (sugestão do Protocol100M no Indie Hackers: limite sem data deixa todo mundo esperar).
 * Depois dele, o checkout recusa novas assinaturas; a verificação grátis continua. 13/12/2026, 23h59 em Brasília.
 * O prazo é real: não estender sem trocar o texto da página e dos termos.
 */
export const FOUNDING_CLOSES_AT = "2026-12-14T02:59:59Z";
export const FOUNDING_CLOSES_LABEL = { en: "December 13", pt: "13 de dezembro" } as const;

export function foundingClosed(now: Date = new Date()): boolean {
  return now.getTime() > Date.parse(FOUNDING_CLOSES_AT);
}

/** A âncora do formulário da primeira verificação grátis na página /founding. */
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
