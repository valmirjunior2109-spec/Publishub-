import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, X } from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { FixForm } from "@/components/fix/FixForm";
import { Swoosh } from "@/components/ui/Swoosh";
import { WaitlistTracker } from "@/components/waitlist/WaitlistTracker";
import { FIX_COPY } from "@/content/fix";
import { formatFixPrice } from "@/lib/fix";
import { HTML_LANG, localePath, type Locale } from "@/lib/i18n";

/**
 * Publishub Fix nos dois idiomas: o pivô de dezembro de 2026. Um pedido só, pago: "quebrou, eu conserto".
 * O formulário fica no topo, ao lado da promessa, porque quem chega aqui está com o app quebrado agora.
 */
export interface FixPreset {
  url?: string;
  checkId?: string | null;
  source?: string;
}

/** ?url=, ?check= e ?from= da URL, limpos (o relatório do /check e os guias mandam a pessoa com eles). */
export function fixPreset(params: { url?: string | string[]; check?: string | string[]; from?: string | string[] }): FixPreset {
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const url = one(params.url)?.slice(0, 300);
  const check = one(params.check);
  const from = one(params.from)?.toLowerCase();
  return {
    url: url || undefined,
    checkId: check && /^[0-9a-f-]{36}$/i.test(check) ? check : null,
    source: from && /^[a-z0-9_-]{1,60}$/.test(from) ? from : undefined,
  };
}

export function FixPage({ locale, preset = {} }: { locale: Locale; preset?: FixPreset }) {
  const t = FIX_COPY[locale];
  const price = formatFixPrice(locale);

  return (
    <div lang={HTML_LANG[locale]}>
      <WaitlistTracker />

      <section aria-labelledby="fix-heading" className="zone-blast relative overflow-hidden">
        <Swoosh edge="bottom" />
        <div className="container-page relative grid gap-10 pb-24 pt-20 sm:pb-32 sm:pt-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
          <div>
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1 id="fix-heading" className="mt-4 text-[2.4rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted sm:text-xl">{t.hero.sub}</p>
            <p className="mt-6 max-w-xl text-[17px]">
              <strong className="text-2xl text-ink">{price}</strong>
              <span className="text-muted">{t.hero.priceNote}</span>
            </p>
            <ul className="mt-8 grid max-w-xl gap-2">
              {t.fixes.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div id="order" className="scroll-mt-20 rounded-md border border-line-strong bg-card p-6 shadow-[5px_5px_0_0_var(--line)] sm:p-8">
            <h2 className="text-2xl font-bold">{t.form.title}</h2>
            <div className="mt-5">
              <FixForm locale={locale} presetUrl={preset.url} checkId={preset.checkId} source={preset.source} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <h2 id="how-heading" className="text-3xl font-bold sm:text-[2.5rem] sm:leading-[1.1]">
            {t.how.title}
          </h2>
          <ol className="mt-8 grid gap-4">
            {t.how.steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="font-pixel text-lg text-accent">0{index + 1}</span>
                <span className="text-lg">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid content-start gap-6">
          <div className="rounded-md border-2 border-action bg-card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold">
              <ShieldCheck aria-hidden="true" className="h-5 w-5 text-accent" />
              {t.guarantee.title}
            </h3>
            <p className="mt-2 text-muted">{t.guarantee.text}</p>
          </div>
          <p className="flex items-start gap-3 text-[15px] text-muted">
            <X aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
            {t.fixes.not}
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container-page py-16 sm:py-20">
          <div className="grid max-w-3xl gap-6 rounded-md border border-line-strong bg-card p-6 sm:grid-cols-[auto_1fr] sm:p-8">
            <Image src="/founder/valmir.jpg" alt={t.founder.photoAlt} width={112} height={112} className="h-24 w-24 rounded-md border border-line-strong object-cover sm:h-28 sm:w-28" />
            <div>
              <h2 className="text-2xl font-bold">{t.founder.title}</h2>
              <p className="mt-3 text-lg text-muted">{t.founder.text}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="container-page grid gap-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
        <h2 id="faq-heading" className="text-3xl font-bold sm:text-[2.5rem] sm:leading-[1.1]">
          {t.faqTitle}
        </h2>
        <div>
          <FaqList items={[...t.faq]} />
          <Link href={localePath(locale, "/check")} data-cta="fix_check" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-semibold">
            {t.check}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
