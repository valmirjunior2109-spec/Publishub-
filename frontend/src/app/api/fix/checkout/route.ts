import { ConfigError, db, UUID_RE } from "@/lib/server/db";
import { clientIp, EMAIL_RE, errorJson, hashIp, json } from "@/lib/server/request";
import { stripe } from "@/lib/server/stripe";
import { cleanAppUrl, cleanText, cleanUtm, crossSite, readJson } from "@/lib/server/waitlist";
import { FIX_PATH, FIX_PLATFORMS, FIX_PRICE, FIX_PRODUCT, FIX_PROBLEM_MAX, FIX_SUCCESS_PATH, FIX_TERMS, type FixPlatform } from "@/lib/fix";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";

/** Menos que isso entre abrir o formulário e enviar é robô, não gente. */
const MIN_FILL_MS = 1500;
/** Pedidos por IP por hora. */
const MAX_PER_HOUR = 5;

/**
 * POST { email, appUrl, problem, platform?, checkId?, source?, locale?, utm?, elapsedMs, website } → { url } do Stripe Checkout.
 *
 * Publishub Fix: pagamento único (modo "payment"), preço fixo de lib/fix.ts (price_data: nada para criar no painel do Stripe).
 * Grava o pedido em public.fix_orders como 'pending' antes de abrir o Checkout; quem marca 'paid' é o webhook
 * (/api/stripe/webhook → lib/server/fix.ts), que também avisa o fundador por e-mail.
 * Erros: 400 (campos inválidos, robô), 403, 429, 502, 503.
 */
export async function POST(request: Request) {
  if (crossSite(request)) return errorJson("Not allowed.", 403, "FORBIDDEN");
  const body = await readJson(request, 8192);
  if (!body) return errorJson("Send a JSON body with your request.", 400, "BAD_REQUEST");

  if (cleanText(body.website, 200)) return errorJson("We couldn't send your request. Please try again.", 400, "REJECTED");
  if (typeof body.elapsedMs === "number" && body.elapsedMs < MIN_FILL_MS) return errorJson("That was fast. Please wait a second and try again.", 400, "TOO_FAST");

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return errorJson("Enter a valid email address, like you@company.com.", 400, "INVALID_EMAIL");
  const appUrl = cleanAppUrl(body.appUrl);
  if (!appUrl) return errorJson("Enter your app's public URL, like myapp.vercel.app.", 400, "INVALID_URL");
  // o texto do problema mantém as quebras de linha (cleanText juntaria tudo numa linha só)
  const problem = typeof body.problem === "string" ? body.problem.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, FIX_PROBLEM_MAX) : "";
  if (problem.length < 10) return errorJson("Tell me what's broken in a sentence or two.", 400, "INVALID_PROBLEM");
  const platform: FixPlatform | null = FIX_PLATFORMS.includes(body.platform as FixPlatform) ? (body.platform as FixPlatform) : null;
  const checkId = typeof body.checkId === "string" && UUID_RE.test(body.checkId) ? body.checkId : null;
  const source = cleanText(body.source, 60)?.toLowerCase().replace(/[^a-z0-9_-]/g, "") || null;
  const pt = body.locale === "pt";
  const utm = cleanUtm(body.utm);
  const ipHash = hashIp(clientIp(request));

  try {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await db().from("fix_orders").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
    if ((count ?? 0) >= MAX_PER_HOUR) return errorJson("Too many attempts from this network. Please try again later.", 429, "RATE_LIMITED");

    const { data: order, error } = await db()
      .from("fix_orders")
      .insert({
        email,
        app_url: appUrl,
        problem,
        platform,
        locale: pt ? "pt" : "en",
        check_id: checkId,
        source,
        ip_hash: ipHash,
        utm_source: utm.utm_source ?? null,
        utm_medium: utm.utm_medium ?? null,
        utm_campaign: utm.utm_campaign ?? null,
        utm_content: utm.utm_content ?? null,
      })
      .select("id")
      .single();
    if (error) throw error;

    const metadata = { product: FIX_PRODUCT, order_id: order.id, ...utm };
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: FIX_PRICE.currency,
            unit_amount: FIX_PRICE.amount,
            product_data: {
              name: pt ? "Publishub Fix: conserto do seu app" : "Publishub Fix: fix for your app",
              description: pt
                ? `Um problema em produção, consertado em até ${FIX_TERMS.hours} horas. Reembolso integral se eu não resolver.`
                : `One production problem, fixed within ${FIX_TERMS.hours} hours. Full refund if I can't fix it.`,
            },
          },
        },
      ],
      customer_email: email,
      client_reference_id: order.id,
      metadata,
      payment_intent_data: { metadata, description: `Publishub Fix: ${appUrl}` },
      locale: pt ? "pt-BR" : "auto",
      custom_text: {
        submit: {
          message: pt
            ? `Em até ${FIX_TERMS.hours} horas eu te escrevo com o conserto ou com o que preciso para fazê-lo. Se eu não resolver, devolvo tudo.`
            : `Within ${FIX_TERMS.hours} hours I'll email you the fix, or what I need from you to make it. If I can't fix it, you get a full refund.`,
        },
      },
      success_url: `${SITE_URL}${pt ? "/pt" : ""}${FIX_SUCCESS_PATH}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}${pt ? "/pt" : ""}${FIX_PATH}`,
    });
    if (!session.url) return errorJson("Checkout is unavailable right now.", 502, "CHECKOUT_ERROR");
    await db().from("fix_orders").update({ stripe_checkout_session_id: session.id, updated_at: new Date().toISOString() }).eq("id", order.id);
    return json({ url: session.url });
  } catch (error) {
    if (error instanceof ConfigError) return errorJson("Checkout isn't configured yet.", 503, "NOT_CONFIGURED");
    console.error("fix checkout failed (has supabase/migrations/20261217000000_fix_orders.sql run?)", error);
    return errorJson("Checkout is unavailable right now. Please try again in a moment.", 502, "CHECKOUT_ERROR");
  }
}
