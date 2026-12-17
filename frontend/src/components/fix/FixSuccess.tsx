import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { FIX_PRODUCT, FIX_TERMS } from "@/lib/fix";
import { HTML_LANG, localePath, type Locale } from "@/lib/i18n";
import { stripe } from "@/lib/server/stripe";
import { SUPPORT_EMAIL } from "@/lib/site";

/**
 * Depois do Stripe Checkout do Publishub Fix. Lê a sessão no Stripe só para mostrar o status;
 * quem grava o pagamento (e avisa o fundador) é o webhook.
 */
async function sessionSummary(sessionId: string | undefined) {
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  try {
    const session = await stripe().checkout.sessions.retrieve(sessionId);
    if (session.metadata?.product !== FIX_PRODUCT) return null;
    return { paid: session.payment_status === "paid", email: session.customer_details?.email ?? null };
  } catch {
    return null;
  }
}

const COPY = {
  en: {
    paid: "Payment received. I'm on it.",
    pending: "We're confirming your payment",
    unknown: "Publishub Fix",
    paidText: (email: string | null) => `Thank you. I'll write to ${email ?? "you"} within a few hours, and you'll have the fix within ${FIX_TERMS.hours} hours.`,
    pendingText: "Your payment is still being confirmed. Refresh this page in a minute, or email me if it doesn't update.",
    unknownText: "If you just paid, thank you. You'll get a receipt from Stripe by email, and a message from me within a few hours.",
    nextTitle: "While you wait",
    next: [
      "Keep the app as it is now, so I can see the problem live. If you must change it, tell me what you changed.",
      "Have an invite ready for your GitHub repo or your Lovable/Bolt project. I'll tell you exactly what I need.",
      "Any error message, screenshot or link that shows the problem helps: reply to my email with it.",
    ],
    refund: `If I can't fix it, you get a full refund. Questions: `,
    back: "Back to Publishub",
  },
  pt: {
    paid: "Pagamento recebido. Já estou nisso.",
    pending: "Estamos confirmando o seu pagamento",
    unknown: "Publishub Fix",
    paidText: (email: string | null) => `Obrigado. Eu te escrevo${email ? ` em ${email}` : ""} em poucas horas, e você recebe o conserto em até ${FIX_TERMS.hours} horas.`,
    pendingText: "O seu pagamento ainda está sendo confirmado. Atualize a página em um minuto, ou me mande um e-mail se não mudar.",
    unknownText: "Se você acabou de pagar, obrigado. O Stripe te manda o recibo por e-mail, e eu te escrevo em poucas horas.",
    nextTitle: "Enquanto isso",
    next: [
      "Deixe o app como está agora, para eu ver o problema acontecendo. Se precisar mudar algo, me conte o que mudou.",
      "Deixe à mão um convite para o seu repositório no GitHub ou para o projeto no Lovable/Bolt. Eu te digo exatamente do que preciso.",
      "Qualquer mensagem de erro, print ou link que mostre o problema ajuda: responda o meu e-mail com ele.",
    ],
    refund: `Se eu não resolver, você recebe tudo de volta. Dúvidas: `,
    back: "Voltar para a Publishub",
  },
} as const;

export async function FixSuccess({ locale, sessionId }: { locale: Locale; sessionId?: string }) {
  const t = COPY[locale];
  const summary = await sessionSummary(sessionId);

  return (
    <div lang={HTML_LANG[locale]} className="container-page max-w-3xl py-14 sm:py-20">
      <LogoMark size={64} />
      <h1 className="mt-6 text-3xl font-bold sm:text-5xl">{summary?.paid ? t.paid : summary ? t.pending : t.unknown}</h1>
      <p className="mt-4 text-lg">{summary?.paid ? t.paidText(summary.email) : summary ? t.pendingText : t.unknownText}</p>
      <h2 className="mt-10 text-xl font-semibold">{t.nextTitle}</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6 text-[17px]">
        {t.next.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
      <p className="mt-8">
        {t.refund}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <p className="mt-6">
        <Link href={localePath(locale, "/")}>{t.back}</Link>
      </p>
    </div>
  );
}
