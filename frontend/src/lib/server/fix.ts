import type Stripe from "stripe";
import { FIX_PLATFORM_LABELS, FIX_PRODUCT, type FixPlatform } from "@/lib/fix";
import { SITE_URL } from "@/lib/site";
import { db } from "./db";
import { emailOwner } from "./notify";
import { captureServer } from "./posthog";

/**
 * Os eventos do Stripe do Publishub Fix (pagamento único) → public.fix_orders.
 * - checkout.session.completed / async_payment_succeeded, pago: 'paid' e um e-mail ao fundador com o pedido;
 * - checkout.session.expired: 'expired' (só se ainda estava 'pending');
 * - charge.refunded (reembolso pelo painel do Stripe): 'refunded'.
 * Devolve true quando o evento era do Fix (e foi tratado), false quando é de outro produto.
 * Precisa rodar ANTES de applyLegacyReservationEvent, que trata qualquer charge.refunded como seu.
 */

const idOf = (value: string | { id: string } | null | undefined) => (typeof value === "string" ? value : (value?.id ?? null));

export async function applyFixEvent(event: Stripe.Event): Promise<boolean> {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.metadata?.product !== FIX_PRODUCT) return false;
      // boleto e afins: completed chega antes do pagamento; o async_payment_succeeded traz o "paid"
      if (session.payment_status !== "paid") return true;
      const orderId = session.metadata?.order_id || session.client_reference_id;
      if (!orderId) return true;
      const { data: order, error } = await db()
        .from("fix_orders")
        .update({
          status: "paid",
          amount: session.amount_total,
          currency: session.currency,
          stripe_checkout_session_id: session.id,
          stripe_payment_intent_id: idOf(session.payment_intent),
          paid_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", orderId)
        .in("status", ["pending", "expired"])
        .select("id, email, app_url, problem, platform, locale, check_id, source, utm_source")
        .maybeSingle();
      if (error) throw error;
      // null = evento repetido (já estava pago): não manda o e-mail de novo
      if (!order) return true;
      const amount = session.amount_total !== null ? `${(session.amount_total / 100).toFixed(2)} ${session.currency?.toUpperCase() ?? ""}` : "?";
      await emailOwner({
        subject: `PAID FIX ${amount}: ${order.app_url} · ${order.email}`,
        replyTo: order.email,
        fields: [
          ["Paid", amount],
          ["Email", order.email],
          ["App", order.app_url],
          ["Built with", order.platform ? FIX_PLATFORM_LABELS[order.platform as FixPlatform] ?? order.platform : "(not given)"],
          ["Check report", order.check_id ? `${SITE_URL}/check/${order.check_id}` : "(none)"],
          ["Language", order.locale],
          ["From", order.source ?? "(direct)"],
          ["UTM source", order.utm_source ?? "(none)"],
          ["Order", order.id],
          ["Deadline", "48 hours from now: reply with the fix or what you need"],
        ],
        body: order.problem,
      });
      await captureServer("fix_paid", order.email, { amount: session.amount_total, currency: session.currency, source: order.source, utm_source: order.utm_source });
      return true;
    }
    case "checkout.session.expired": {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.metadata?.product !== FIX_PRODUCT) return false;
      const orderId = session.metadata?.order_id || session.client_reference_id;
      if (!orderId) return true;
      const { error } = await db().from("fix_orders").update({ status: "expired", updated_at: new Date().toISOString() }).eq("id", orderId).eq("status", "pending");
      if (error) throw error;
      return true;
    }
    case "charge.refunded": {
      const charge = event.data.object as Stripe.Charge;
      if (charge.metadata?.product !== FIX_PRODUCT) {
        // o metadata do payment_intent nem sempre é copiado para a cobrança: confere pelo id do pagamento
        const intent = idOf(charge.payment_intent);
        if (!intent) return false;
        const { data } = await db().from("fix_orders").select("id").eq("stripe_payment_intent_id", intent).maybeSingle();
        if (!data) return false;
      }
      if (!charge.refunded) return true;
      const intent = idOf(charge.payment_intent);
      if (!intent) return true;
      const { error } = await db().from("fix_orders").update({ status: "refunded", updated_at: new Date().toISOString() }).eq("stripe_payment_intent_id", intent);
      if (error) throw error;
      return true;
    }
    default:
      return false;
  }
}
