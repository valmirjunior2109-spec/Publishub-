import { ConfigError } from "@/lib/server/db";
import { EMAIL_RE, errorJson, json } from "@/lib/server/request";
import { foundingSpots } from "@/lib/server/founding";
import { foundingCustomersPriceId, stripe } from "@/lib/server/stripe";
import { cleanUtm, crossSite, readJson } from "@/lib/server/waitlist";
import { FOUNDING_CUSTOMERS_PRODUCT, FOUNDING_PATH, FOUNDING_TERMS, formatFoundingPrice, foundingClosed, PAYMENT_SUCCESS_PATH } from "@/lib/founding";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";

/**
 * POST { email?, utm?, locale? } → { url } do Stripe Checkout da ASSINATURA Founding Customers.
 *
 * Modo "subscription", cobrado no dia (desde dezembro de 2026; antes era uma reserva em modo "setup", US$ 0 até o
 * lançamento). O serviço é a verificação manual semanal feita pelo fundador, que vira o produto automático quando
 * lançar, sem mudar o preço. Quem grava a assinatura é o webhook (/api/stripe/webhook → founding_subscriptions).
 */
export async function POST(request: Request) {
  if (crossSite(request)) return errorJson("Not allowed.", 403, "FORBIDDEN");
  const body = (await readJson(request)) ?? {};
  const email = typeof body.email === "string" && EMAIL_RE.test(body.email.trim()) ? body.email.trim().toLowerCase() : undefined;
  const utm = cleanUtm(body.utm);
  const pt = body.locale === "pt";
  const priceId = foundingCustomersPriceId();

  // o plano de fundador tem prazo (FOUNDING_CLOSES_AT): depois dele, nenhuma assinatura nova
  if (foundingClosed()) {
    return errorJson("The founding plan is closed to new subscribers. You can still ask for a free check.", 409, "CLOSED");
  }

  // as vagas são limitadas porque o "agora" é feito à mão. Se o banco não responder, não bloqueia ninguém.
  const spots = await foundingSpots();
  if (spots && spots.left <= 0) {
    return errorJson("Founding Customer spots are full. Join the waitlist to hear when more open.", 409, "SOLD_OUT");
  }

  try {
    // o preço que vai valer no lançamento: precisa ser recorrente e ativo (e o Checkout mostra o valor certo)
    const price = await stripe().prices.retrieve(priceId);
    if (price.type !== "recurring" || !price.active || !price.recurring || price.unit_amount === null) {
      console.error("founding price is not an active recurring price", priceId, price.type, price.active);
      return errorJson("Checkout is unavailable right now.", 500, "PRICE_NOT_RECURRING");
    }
    const { amount, per } = formatFoundingPrice({ amount: price.unit_amount, currency: price.currency, interval: price.recurring.interval, intervalCount: price.recurring.interval_count });

    const metadata = { product: FOUNDING_CUSTOMERS_PRODUCT, price_id: priceId, ...utm };
    const session = await stripe().checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: email,
      metadata,
      subscription_data: { metadata, description: "Publishub Founding Customers: weekly manual checks until the automated product launches" },
      locale: pt ? "pt-BR" : "auto",
      custom_text: {
        submit: {
          message: pt
            ? `Você paga ${amount}${per} a partir de hoje. Em até 48 horas, te mando um e-mail para combinar seus fluxos. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${FOUNDING_TERMS.refundDays} dias.`
            : `You'll pay ${amount}${per} starting today. Within 48 hours, I'll email you to set up your flows. Cancel anytime; your first payment is refundable on request within ${FOUNDING_TERMS.refundDays} days.`,
        },
      },
      success_url: `${SITE_URL}${PAYMENT_SUCCESS_PATH}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}${pt ? "/pt" : ""}${FOUNDING_PATH}`,
    });
    if (!session.url) return errorJson("Checkout is unavailable right now.", 502, "CHECKOUT_ERROR");
    return json({ url: session.url });
  } catch (error) {
    if (error instanceof ConfigError) return errorJson("Checkout isn't configured yet.", 503, "NOT_CONFIGURED");
    console.error("founding checkout failed", error);
    // só o tipo, o código e o campo do erro do Stripe (nunca a mensagem, que pode trazer ids)
    const e = error as { type?: unknown; code?: unknown; param?: unknown };
    const detail =
      typeof e?.type === "string" && e.type.startsWith("Stripe")
        ? { type: e.type, code: typeof e.code === "string" ? e.code : undefined, param: typeof e.param === "string" ? e.param : undefined }
        : undefined;
    return json({ error: { message: "Checkout is unavailable right now. Please try again in a moment.", code: "CHECKOUT_ERROR", stripe: detail } }, 502);
  }
}
