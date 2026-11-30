import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { FOUNDING_CUSTOMERS_PRODUCT, FOUNDING_TERMS, FOUNDING_TERMS_ANCHOR } from "@/lib/founding";
import { stripe } from "@/lib/server/stripe";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Welcome, founding customer",
  robots: { index: false, follow: false },
};

/**
 * Depois do Stripe Checkout do Founding Customers. Lê a sessão no Stripe só para mostrar o status;
 * quem grava a assinatura é o webhook. Modo "subscription" = o plano de fundador (o modelo atual, cobrado ao assinar);
 * modo "setup" = as reservas do modelo anterior (US$ 0 até o lançamento).
 */
async function sessionSummary(sessionId: string | undefined) {
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  try {
    const session = await stripe().checkout.sessions.retrieve(sessionId);
    if (session.metadata?.product !== FOUNDING_CUSTOMERS_PRODUCT) return null;
    return { mode: session.mode, complete: session.status === "complete", email: session.customer_details?.email ?? null };
  } catch {
    return null;
  }
}

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  const summary = await sessionSummary(session_id);
  const subscribed = summary?.complete && summary.mode === "subscription";
  // reservas do modelo anterior (cartão guardado, US$ 0 até o lançamento): só aparecem se alguém voltar a um link antigo
  const reserved = summary?.complete && summary.mode === "setup";

  return (
    <div className="container-page max-w-3xl py-14 sm:py-20">
      <LogoMark size={64} />
      <h1 className="mt-6 text-3xl font-bold sm:text-5xl">
        {subscribed ? "Welcome, founding customer." : reserved ? "Your founding spot is reserved." : summary ? "We're confirming your subscription" : "Founding Customers"}
      </h1>
      <p className="mt-4 text-lg">
        {subscribed
          ? `Thank you for backing Publishub from day one. Your founding plan is active${summary?.email ? `, and I'll write to ${summary.email}` : ""}.`
          : reserved
            ? `Thank you for backing Publishub. You haven't been charged. ${summary?.email ? `We'll write to ${summary.email} before your first charge.` : "We'll email you before your first charge."}`
            : summary
              ? "Your payment is still being confirmed. Refresh this page in a minute, or email us if it doesn't update."
              : "If you just subscribed, thank you. You'll get a confirmation from Stripe by email."}
      </p>

      {(subscribed || !summary) && (
        <>
          <h2 className="mt-10 text-xl font-semibold">What happens next</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6 text-[17px]">
            <li>
              <strong>Within 48 hours:</strong> I&apos;ll email you. Reply with your app&apos;s URL (production or a preview) and the flows that must never break. If you&apos;d rather talk, we can book a 20-minute call, but it&apos;s optional.
            </li>
            <li>
              <strong>That same week:</strong> your first report, with screenshots of every step and how to reproduce anything that failed.
            </li>
            <li>
              <strong>Every week after that:</strong> I re-check your flows by hand, and after deploys you tell me about. If something breaks, you hear from me.
            </li>
            <li>
              <strong>When the automated product launches:</strong> it&apos;s included at the same founding price. Cancel anytime; your first payment is refundable on request within {FOUNDING_TERMS.refundDays} days.
            </li>
          </ol>
        </>
      )}
      {reserved && (
        <p className="mt-8">
          Your reservation is from our earlier model: you&apos;re charged nothing before launch, and we&apos;ll email you at least {FOUNDING_TERMS.noticeDays} days before your first charge.
        </p>
      )}
      <p className="mt-8">
        To cancel or ask anything, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. <Link href={`/terms#${FOUNDING_TERMS_ANCHOR}`}>Full terms</Link>.
      </p>
      <p className="mt-6">
        <Link href="/">Back to Publishub</Link>
      </p>
    </div>
  );
}
