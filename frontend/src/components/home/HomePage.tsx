import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Bot, Check, Code2, ExternalLink, FileSearch, Globe, MapPinned, MonitorSmartphone, ScanEye, TriangleAlert, Wrench } from "lucide-react";
import type { CSSProperties } from "react";
import { CheckForm } from "@/components/check/CheckForm";
import { CheckIssues } from "@/components/check/CheckIssues";
import { CheckStatsLine } from "@/components/check/CheckStatsLine";
import { FaqList } from "@/components/FaqList";
import { FeedbackForm } from "@/components/FeedbackForm";
import { Reveal } from "@/components/Reveal";
import { buttonClasses } from "@/components/ui/Button";
import { PixelIcon, type PixelIconName } from "@/components/ui/Pixel";
import { Swoosh } from "@/components/ui/Swoosh";
import { FoundingPriceAmount, FoundingPriceText } from "@/components/waitlist/FoundingPrice";
import { FoundingSpots } from "@/components/waitlist/FoundingSpots";
import { StillworksBanner } from "@/components/waitlist/StillworksBanner";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { WaitlistTracker } from "@/components/waitlist/WaitlistTracker";
import { HOME_COPY } from "@/content/home";
import { sampleReport } from "@/content/home-demo";
import { ISSUE_TEXT } from "@/lib/check/issues";
import type { Verdict } from "@/lib/check/types";
import { cn } from "@/lib/cn";
import { FOUNDING_PATH, FOUNDING_TERMS_ANCHOR, FREE_CHECK_ANCHOR, PRICING_ANCHOR, stillworksLink } from "@/lib/founding";
import { HTML_LANG, localePath, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

/**
 * A home nos dois idiomas: a estrutura é a mesma, os textos vêm de content/home.tsx.
 *
 * A história, na ordem: a promessa e a ação principal (o teste grátis, com o formulário já no hero), o problema
 * (a IA acelera, as falhas se escondem, testar à mão toma tempo), como funciona, o relatório de exemplo (o formato
 * real, com um app fictício), por que um navegador real, o que existe hoje e o que vem depois, quem está por trás,
 * os preços (grátis e Founding Customers), o stillworks, a opinião de quem lê, as dúvidas e o convite final.
 *
 * Uma ação principal em toda a página: testar o app (o formulário em #start). O Founding Customers é a segunda opção,
 * para quem precisa de cadastro, login ou checkout testados agora. As âncoras #how-it-works, #pricing, #faq e
 * #early-access continuam existindo: links antigos (README do stillworks, guias, posts) apontam para elas.
 */

const START_ANCHOR = "start";
const STEP_ICONS = [Globe, MonitorSmartphone, TriangleAlert, Wrench];
const WHY_ICONS = [ScanEye, Bot, FileSearch, Code2];
const STATUS_STYLE = [
  { icon: "pass" as PixelIconName, tone: "text-success", border: "border-success" },
  { icon: "inconclusive" as PixelIconName, tone: "text-warning", border: "border-warning" },
  { icon: null, tone: "text-muted", border: "border-line-strong" },
];
const VERDICT_STYLE: Record<Verdict, { icon: PixelIconName; tone: string }> = {
  pass: { icon: "pass", tone: "text-success" },
  warn: { icon: "inconclusive", tone: "text-warning" },
  fail: { icon: "fail", tone: "text-critical" },
  skip: { icon: "inconclusive", tone: "text-muted" },
};

/** O h1 com um trecho no marca-texto amarelo (se o trecho não estiver no texto, o h1 sai sem marca). */
function markPhrase(text: string, mark: string) {
  const at = text.indexOf(mark);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="hero-mark">{mark}</mark>
      {text.slice(at + mark.length)}
    </>
  );
}

/**
 * Os dados estruturados da home: o produto (SoftwareApplication, com o plano grátis) e as dúvidas com resposta em
 * texto simples (as que têm link ficam de fora, para o texto do JSON-LD ser igual ao da página).
 */
function homeJsonLd(locale: Locale): string {
  const t = HOME_COPY[locale];
  const url = `${SITE_URL}${localePath(locale, "/")}`;
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      url,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      inLanguage: HTML_LANG[locale],
      description: t.meta.description,
      offers: { "@type": "Offer", name: "Publishub Check", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: HTML_LANG[locale],
      mainEntity: t.faq
        .filter((item): item is { q: string; a: string } => typeof item.a === "string")
        .map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const enter = (delay: number) => ({ "--enter-delay": `${delay}ms` }) as CSSProperties;

const H2 = "mt-3 text-3xl font-bold sm:text-[2.75rem] sm:leading-[1.1]";

/** O relatório de exemplo: as três etapas (URL, teste, relatório) com o texto do relatório real. */
function SampleReportDemo({ locale }: { locale: Locale }) {
  const t = HOME_COPY[locale].demo;
  const report = sampleReport(locale);
  const kinds = ISSUE_TEXT[locale].kinds;
  const tiles = [
    { label: kinds.crash, value: report.counts.crash },
    { label: kinds.request, value: report.counts.request },
    { label: kinds.page, value: report.counts.page },
  ];
  const stepLabel = "font-pixel text-sm uppercase tracking-[0.06em] text-muted";

  return (
    <figure className="mt-12 overflow-hidden rounded-md border border-line-strong bg-card shadow-[6px_6px_0_0_var(--line)]">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-2.5 sm:px-5">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="border border-warning px-2 py-0.5 font-pixel text-xs uppercase tracking-[0.06em] text-warning">{t.badge}</span>
      </figcaption>

      <div className="grid lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
        {/* etapas 1 e 2: a URL e o teste rodando */}
        <div className="space-y-7 border-b border-line p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <div>
            <p className={stepLabel}>{t.step1}</p>
            <div aria-hidden="true" className="mt-3 rounded-md border border-line-strong bg-bg p-2">
              <p className="min-h-10 px-2 py-2 font-mono text-[15px]">{report.host}</p>
              <p className={buttonClasses("primary", "md", "pointer-events-none mt-1 w-full")}>
                {t.submit}
                <ArrowRight className="h-4 w-4" />
              </p>
            </div>
            <p className="sr-only">{report.host}</p>
          </div>
          <div>
            <p className={stepLabel}>
              {t.step2} · <span className="normal-case">{t.phaseNote}</span>
            </p>
            <ol className="mt-3 space-y-1.5 text-[15px]">
              {t.phases.map((phase) => (
                <li key={phase} className="flex items-center gap-2">
                  <PixelIcon name="pass" size={12} className="shrink-0 text-success" />
                  {phase}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className={stepLabel}>{t.checksTitle}</p>
            <ul className="mt-3 space-y-1.5 text-[15px]">
              {report.checks.map((check) => {
                const v = VERDICT_STYLE[check.verdict];
                return (
                  <li key={check.id} className="flex items-center justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2">
                      <PixelIcon name={v.icon} size={12} className={cn("shrink-0", v.tone)} />
                      <span className="truncate">{check.label}</span>
                    </span>
                    <span className={cn("shrink-0 font-pixel text-xs", v.tone)}>{t.verdict[check.verdict]}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* etapa 3: o relatório, com os cartões e o texto para o agente do relatório real */}
        <div className="p-5 sm:p-6">
          <p className={stepLabel}>{t.step3}</p>
          <p className="mt-3 text-2xl font-bold text-critical">{t.found(report.problems)}</p>
          <dl className="mt-4 grid grid-cols-3 gap-2">
            {tiles.map(({ label, value }) => (
              <div key={label} className="rounded-md border border-line p-2 sm:p-3">
                <dt className="text-xs text-muted sm:text-sm">{label}</dt>
                <dd className={cn("font-pixel text-2xl", value ? "text-critical" : "text-success")}>{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="sr-only">{t.issuesTitle}</h3>
          <div className="mt-6">
            <CheckIssues issues={report.issues} locale={locale} copyable={false} headingLevel={4} />
          </div>
          <div className="mt-6 rounded-md border border-line bg-surface p-4">
            <p className="flex items-center gap-2 font-semibold">
              <Bot aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              {t.promptTitle}
            </p>
            <p className="mt-1 text-[15px] text-muted">{t.promptText}</p>
            <details className="group mt-3">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-accent [&::-webkit-details-marker]:hidden">
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-90 motion-reduce:transition-none" />
                {t.promptShow}
              </summary>
              <pre className="mt-2 max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-sm border border-line bg-bg p-3 font-mono text-[12.5px] leading-relaxed">{report.prompt}</pre>
            </details>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = HOME_COPY[locale];
  const to = (path: string) => localePath(locale, path);
  const startHref = `#${START_ANCHOR}`;

  return (
    <div lang={HTML_LANG[locale]}>
      <WaitlistTracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeJsonLd(locale) }} />
      <StillworksBanner locale={locale} />

      {/* ---------- 1. hero: a promessa, o que o produto faz e a ação principal (o teste grátis) ---------- */}
      <section aria-labelledby="hero-heading" className="zone-blast relative overflow-hidden">
        <Swoosh edge="top" />
        <Swoosh edge="bottom" />
        <div className="container-page relative pb-28 pt-28 text-center sm:pb-36 sm:pt-32">
          <p className="enter flex flex-wrap justify-center gap-2" style={enter(0)}>
            <span className="tag tag-purple">{t.hero.tags[0]}</span>
            <span className="tag tag-yellow">{t.hero.tags[1]}</span>
          </p>
          <h1 id="hero-heading" className="enter mx-auto mt-6 max-w-4xl text-[2.4rem] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[3.5rem] lg:text-[4rem]" style={enter(80)}>
            {markPhrase(t.hero.h1, t.hero.h1Mark)}
          </h1>
          <p className="enter mx-auto mt-6 max-w-[62ch] text-lg text-muted sm:text-xl" style={enter(160)}>
            {t.hero.sub}
          </p>

          {/* a ação principal: o formulário do teste grátis, sem sair da home */}
          <div id={START_ANCHOR} className="enter mx-auto mt-9 max-w-xl scroll-mt-28" style={enter(240)}>
            <p className="mb-3 text-[15px] font-semibold">{t.hero.form}</p>
            <CheckForm source="home_hero" locale={locale} />
          </div>
          <div className="enter mx-auto mt-5 flex max-w-2xl flex-col items-center justify-center gap-x-6 gap-y-1 text-[15px] sm:flex-row" style={enter(300)}>
            <a href="#demo" data-cta="hero_sample" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:text-ink">
              {t.hero.sample}
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>
            <p className="text-muted">
              {t.hero.manualLead}{" "}
              <Link href={`${to(FOUNDING_PATH)}#${FREE_CHECK_ANCHOR}`} data-cta="hero_founding" className="font-semibold text-ink">
                {t.hero.manualLink}
              </Link>
            </p>
          </div>
          <CheckStatsLine className="mx-auto mt-4 max-w-xl" locale={locale} />

          <div className="enter mt-10" style={enter(360)}>
            <p className="text-[15px] text-muted">{t.hero.builtFor}</p>
            {/* a faixa de "logos": os nomes das ferramentas em roxo, como uma fileira de marcas */}
            <ul className="mx-auto mt-3 flex max-w-3xl flex-wrap items-center justify-center gap-x-7 gap-y-2 font-display text-[17px] font-extrabold tracking-[-0.01em] text-purple-text">
              {["Lovable", "Bolt", "v0", "Replit", "Cursor", "Claude Code"].map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- 2. o problema: a IA acelera, as falhas se escondem, testar à mão toma tempo ---------- */}
      <section aria-labelledby="problem-heading" className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <Reveal>
          <p className="eyebrow">{t.problem.eyebrow}</p>
          <h2 id="problem-heading" className={H2}>
            {t.problem.title}
          </h2>
          <ol className="mt-8 grid gap-5">
            {t.problem.points.map(({ title, text }, index) => (
              <li key={title} className="flex gap-4">
                <span className="font-pixel text-base text-accent">0{index + 1}</span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-[16px] text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-7 text-lg font-semibold">{t.problem.conclusion}</p>
        </Reveal>
        <Reveal>
          <ol aria-label={t.problem.label} className="relative space-y-6 border-l-2 border-line-strong pl-6">
            {t.problem.timeline.map(({ time, text }, index) => (
              <li key={`${time}-${index}`} className="relative">
                <span aria-hidden="true" className={`absolute -left-[33px] top-1.5 h-4 w-4 rounded-sm ${index === 3 ? "bg-critical" : "bg-action"}`} />
                <p className="font-pixel text-sm text-muted">{time}</p>
                <p className={`mt-1 text-lg ${index === 3 ? "font-semibold" : ""}`}>{text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ---------- 3. como funciona (o Publishub Check, que existe hoje) ---------- */}
      <section id="how-it-works" aria-labelledby="how-heading" className="border-y border-line bg-surface">
        <div className="container-page py-20 sm:py-28">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{t.how.eyebrow}</p>
            <h2 id="how-heading" className={H2}>
              {t.how.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{t.how.sub}</p>
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.how.steps.map(({ title, text }, index) => {
              const Icon = STEP_ICONS[index];
              return (
                <Reveal as="li" key={title} delay={index * 70} className="rounded-md border border-line bg-card p-5">
                  <div className="flex items-center justify-between">
                    <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface">
                      <Icon className="h-5 w-5 text-accent" />
                    </span>
                    <span className="font-pixel text-base text-accent">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-1 text-[15px] text-muted">{text}</p>
                </Reveal>
              );
            })}
          </ol>
          <p className="mt-8 flex max-w-3xl items-start gap-2 text-[15px]">
            <PixelIcon name="pass" size={14} className="mt-1 shrink-0 text-success" />
            {t.how.scope}
          </p>
        </div>
      </section>

      {/* ---------- 4. o relatório de exemplo: o formato real, num app fictício ---------- */}
      <section id="demo" aria-labelledby="demo-heading" className="container-page scroll-mt-20 py-20 sm:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t.demo.eyebrow}</p>
          <h2 id="demo-heading" className={H2}>
            {t.demo.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{t.demo.sub}</p>
        </Reveal>
        <SampleReportDemo locale={locale} />
        <a href={startHref} data-cta="demo_check" className={buttonClasses("primary", "lg", "mt-8")}>
          {t.demo.cta}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </section>

      {/* ---------- 5. por que um navegador real ---------- */}
      <section aria-labelledby="why-heading" className="border-y border-line bg-surface">
        <div className="container-page py-20 sm:py-28">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{t.why.eyebrow}</p>
            <h2 id="why-heading" className={H2}>
              {t.why.title}
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
            {t.why.items.map(({ title, text }, index) => {
              const Icon = WHY_ICONS[index];
              return (
                <li key={title} className="bg-card p-6 sm:p-7">
                  <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
                  <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 text-[15px] text-muted">{text}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 max-w-3xl text-[15px] text-muted">{t.why.note}</p>
        </div>
      </section>

      {/* ---------- 6. o que existe hoje, o que está em desenvolvimento e o que é roadmap ---------- */}
      <section id="status" aria-labelledby="status-heading" className="container-page py-20 sm:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t.status.eyebrow}</p>
          <h2 id="status-heading" className={H2}>
            {t.status.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{t.status.sub}</p>
        </Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.3fr_1fr_1fr]">
          {t.status.columns.map(({ label, items }, index) => {
            const s = STATUS_STYLE[index];
            return (
              <Reveal key={label} delay={index * 70} className={cn("rounded-md border bg-card p-6", index === 0 ? "border-2 border-success" : "border-line")}>
                <h3 className={cn("flex items-center gap-2 border-b pb-3 font-pixel text-base uppercase tracking-[0.06em]", s.tone, s.border)}>
                  {s.icon ? <PixelIcon name={s.icon} size={14} className="shrink-0" /> : <MapPinned aria-hidden="true" className="h-4 w-4 shrink-0" />}
                  {label}
                </h3>
                <ul className={cn("mt-4 grid gap-3 text-[15px]", index > 0 && "text-muted")}>
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      {index === 0 ? <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" /> : <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-line-strong" />}
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-[15px] text-muted">{t.status.noDates}</p>
      </section>

      {/* ---------- 7. quem está por trás: uma pessoa, não uma marca sem rosto ---------- */}
      <section aria-labelledby="founder-heading" className="container-page pb-20 sm:pb-28">
        <Reveal className="mx-auto grid max-w-3xl gap-8 rounded-md border border-line-strong bg-card p-6 shadow-[5px_5px_0_0_var(--line)] sm:grid-cols-[auto_1fr] sm:p-10">
          <Image src="/founder/valmir.jpg" alt={t.founder.photoAlt} width={112} height={112} className="h-24 w-24 rounded-md border border-line-strong object-cover sm:h-28 sm:w-28" />
          <div>
            <p className="eyebrow">{t.founder.eyebrow}</p>
            <h2 id="founder-heading" className="mt-3 text-2xl font-bold sm:text-3xl">
              {t.founder.title}
            </h2>
            <div className="mt-4 space-y-4 text-lg text-muted">
              <p>{t.founder.p1}</p>
              <p className="text-ink">{t.founder.p2}</p>
              <p>{t.founder.p3}</p>
            </div>
            <p className="mt-5 font-semibold">{t.founder.sign}</p>
          </div>
        </Reveal>
      </section>

      {/* ---------- 8. preços: o grátis (a ação principal) e o Founding Customers ---------- */}
      <section id={PRICING_ANCHOR} aria-labelledby="pricing-heading" className="zone-blast border-y border-line bg-surface">
        <div className="container-page py-20 sm:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">{t.plans.eyebrow}</p>
            <h2 id="pricing-heading" className={H2}>
              {t.plans.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{t.plans.sub}</p>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-5xl items-start gap-6 lg:grid-cols-2">
            {/* grátis */}
            <div className="flex flex-col rounded-md border-2 border-action bg-card p-6 shadow-pixel-lg sm:p-8">
              <h3 className="text-xl font-bold">{t.plans.free.name}</h3>
              <p className="mt-1 text-[15px] text-muted">{t.plans.free.tagline}</p>
              <p className="mt-5 text-5xl font-extrabold tracking-[-0.04em]">{t.plans.free.price}</p>
              <ul className="mt-6 grid gap-3">
                {t.plans.free.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-8">
                <a href={startHref} data-cta="pricing_free_check" className={buttonClasses("primary", "lg", "w-full")}>
                  {t.plans.free.cta}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <p className="mt-3 text-sm text-muted">{t.plans.free.note}</p>
              </div>
            </div>

            {/* Founding Customers: verificação manual dos fluxos com login, pelo fundador */}
            <div className="flex h-full flex-col rounded-md border border-line-strong bg-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold">{t.plans.founding.name}</h3>
                <span className="border border-accent px-2 py-0.5 font-pixel text-xs uppercase tracking-[0.06em] text-accent">{t.plans.founding.badge}</span>
              </div>
              <p className="mt-1 text-[15px] text-muted">{t.plans.founding.tagline}</p>
              {/* o preço vem do Stripe (/api/founding/price): a home continua estática */}
              <p className="mt-5 flex min-h-12 flex-wrap items-baseline gap-x-2">
                <FoundingPriceAmount locale={locale} />
              </p>
              <p className="mt-4 border-l-4 border-success bg-accent-soft px-4 py-3 text-[15px]">{t.plans.founding.first}</p>
              <p className="mt-5 font-semibold">{t.plans.founding.perksTitle}</p>
              <ul className="mt-3 grid gap-2.5 text-[15px]">
                {t.plans.founding.perks.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <PixelIcon name="star" size={14} className="mt-1 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px] font-semibold text-muted">{t.plans.founding.launchTitle}</p>
              <ul className="mt-2 grid gap-2 text-[15px] text-muted">
                {t.plans.founding.launchPerks.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-line-strong" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[15px]">
                {t.plans.founding.billingA}{" "}
                <strong>
                  <FoundingPriceText locale={locale} />
                </strong>
                {t.plans.founding.billingB}
              </p>
              <div className="mt-auto pt-7">
                <FoundingSpots locale={locale} />
                <p className="mt-1 text-sm text-muted">{t.plans.founding.spotsWhy}</p>
                <Link href={`${to(FOUNDING_PATH)}#${FREE_CHECK_ANCHOR}`} data-cta="home_founding_free_check" className={buttonClasses("secondary", "lg", "mt-4 h-auto w-full !whitespace-normal py-3")}>
                  {t.plans.founding.cta}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
                <p className="mt-3 text-sm text-muted">
                  {t.plans.founding.secure} <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. <Link href={`/terms#${FOUNDING_TERMS_ANCHOR}`}>{t.plans.founding.terms}</Link>.
                </p>
                <Link href={to(FOUNDING_PATH)} data-cta="home_founding_details" className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold">
                  {t.plans.founding.details}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 9. stillworks: o núcleo open source ---------- */}
      <section id="open-source" aria-labelledby="open-heading" className="container-page py-20 sm:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{t.stillworks.eyebrow}</p>
          <h2 id="open-heading" className={H2}>
            {t.stillworks.title}
          </h2>
          <div className="mt-4 space-y-4 text-lg text-muted">
            <p>{t.stillworks.p1}</p>
            <p className="text-ink">{t.stillworks.p2}</p>
          </div>
          <a href={stillworksLink("home_open_source")} data-cta="open_core_github" className={buttonClasses("ghost", "lg", "mt-5 px-0")}>
            {t.stillworks.cta}
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        </Reveal>
      </section>

      {/* ---------- 10. dúvidas ---------- */}
      <section id="faq" aria-labelledby="faq-heading" className="border-y border-line bg-surface">
        <div className="container-page grid gap-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
          <h2 id="faq-heading" className="text-3xl font-bold sm:text-[2.75rem] sm:leading-[1.1]">
            {t.faqTitle}
          </h2>
          <FaqList items={t.faq} />
        </div>
      </section>

      {/* ---------- 11. feedback sobre a proposta: vai para o fundador ---------- */}
      <section id="feedback" aria-labelledby="feedback-heading" className="container-page grid items-start gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16">
        <Reveal>
          <p className="eyebrow">{t.feedback.eyebrow}</p>
          <h2 id="feedback-heading" className={H2}>
            {t.feedback.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{t.feedback.sub}</p>
          <p className="mt-4 text-lg">{t.feedback.body}</p>
        </Reveal>
        <FeedbackForm locale={locale} />
      </section>

      {/* ---------- 12. convite final: a mesma ação principal, e a lista para quem só quer acompanhar ---------- */}
      <section id="early-access" aria-labelledby="final-heading" className="container-page pb-4">
        <div className="zone-blast grid items-start gap-10 rounded-md border border-line-strong p-6 sm:p-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 id="final-heading" className="text-3xl font-bold sm:text-[2.75rem] sm:leading-[1.1]">
              {t.final.title}
            </h2>
            <p className="mt-4 max-w-prose text-lg text-muted">{t.final.text}</p>
            <CheckForm source="home_final" locale={locale} className="mt-7" />
          </div>
          <div className="lg:border-l lg:border-line lg:pl-10">
            <h3 className="text-lg font-semibold">{t.final.waitlistTitle}</h3>
            <p className="mt-1 text-[15px] text-muted">{t.final.waitlistText}</p>
            <div className="mt-4">
              <WaitlistForm form="early_access" submitLabel={t.final.submit} layout="stacked" locale={locale} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
