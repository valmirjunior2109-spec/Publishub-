import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Box,
  Check,
  Cloud,
  Database,
  FileSearch,
  Globe,
  KeyRound,
  LayoutDashboard,
  MousePointerClick,
  Plug,
  ScanSearch,
  ShieldCheck,
  TriangleAlert,
  CircleAlert,
} from "lucide-react";
import type { CSSProperties } from "react";
import { CheckForm } from "@/components/check/CheckForm";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";
import { buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/Pixel";
import { FoundingPriceAmount, FoundingPriceText } from "@/components/waitlist/FoundingPrice";
import { FoundingSpots } from "@/components/waitlist/FoundingSpots";
import { StillworksBanner } from "@/components/waitlist/StillworksBanner";
import { FoundingCheckoutButton } from "@/components/waitlist/FoundingCheckoutButton";
import { WaitlistTracker } from "@/components/waitlist/WaitlistTracker";
import { HOME_COPY } from "@/content/home";
import { cn } from "@/lib/cn";
import { FIX_PATH } from "@/lib/fix";
import { FOUNDING_PATH, FOUNDING_TERMS_ANCHOR, PRICING_ANCHOR } from "@/lib/founding";
import { HTML_LANG, localePath, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

/**
 * A home nos dois idiomas: a estrutura é a mesma, os textos vêm de content/home.tsx.
 *
 * A história, na ordem: o hero (a promessa, com uma tela escura do produto como imagem), os quatro passos, o sistema
 * Agent / Cloud / Workbench, privacidade, o que está disponível, preços, dúvidas e o convite final (a lista de acesso
 * pago e o teste grátis).
 *
 * Desde dezembro de 2026 não há lista de espera: a ação principal é o plano pago (Founding Customers), porque a
 * validação é por cliente pagante. O teste grátis (#start) continua na página para quem quer usar o que já existe. As âncoras #how-it-works, #pricing, #faq e
 * #early-access continuam existindo: o cabeçalho e links antigos (README do stillworks, guias, posts) apontam para elas.
 */

const START_ANCHOR = "start";
const EARLY_ACCESS_ANCHOR = "early-access";
const HOW_ANCHOR = "how-it-works";
const STEP_ICONS = [Plug, ScanSearch, MousePointerClick, FileSearch];
const SYSTEM_ICONS = [Bot, Cloud, LayoutDashboard];
const PRIVACY_ICONS = [KeyRound, ShieldCheck, Box, Database];
const TOOLS = ["Claude Code", "Cursor", "Lovable", "Replit", "Bolt", "v0"];

const STATUS_STYLE = [
  { tone: "text-success", border: "border-success", dot: "bg-success" },
  { tone: "text-warning", border: "border-warning", dot: "bg-warning" },
  { tone: "text-muted", border: "border-line-strong", dot: "bg-line-strong" },
];
const PART_STATUS = {
  available: "border-success text-success",
  partial: "border-warning text-warning",
  planned: "border-line-strong text-muted",
} as const;

/** O h1 com um trecho em amarelo (se o trecho não estiver no texto, o h1 sai sem marca). */
function markPhrase(text: string, mark: string) {
  const at = text.indexOf(mark);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="hero-mark sm:block">{mark}</mark>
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
      applicationSubCategory: "Software testing",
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

const H2 = "mt-4 text-3xl font-bold sm:text-[2.75rem] sm:leading-[1.1]";
const PANEL_LABEL = "font-pixel text-[11px] font-bold uppercase tracking-[0.08em] text-muted";

/**
 * A imagem do hero: uma tela escura do produto (projeto conectado, o agente trabalhando, o progresso do teste no
 * navegador, os problemas e o relatório). É uma ilustração com um app inventado, e a legenda diz isso.
 * Sempre escura (zone-blast), também no tema claro.
 */
function AgentConsole({ locale }: { locale: Locale }) {
  const t = HOME_COPY[locale].console;
  const last = t.log.length - 1;
  return (
    <figure aria-label={t.label} className="zone-blast w-full">
      <div className="overflow-hidden rounded-lg border border-line-strong bg-card text-left shadow-pixel-lg">
        {/* a barra da janela */}
        <div className="flex items-center gap-3 border-b border-line bg-bg px-4 py-2.5">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="truncate font-mono text-xs text-muted">{t.window}</span>
        </div>

        <div className="grid gap-3 p-3 sm:p-4">
          {/* o projeto conectado */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-bg px-3 py-2.5">
            <span className="flex min-w-0 items-center gap-2">
              <Globe aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              <span className="text-xs text-muted">{t.project}</span>
              <span className="truncate font-mono text-[13px]">{t.host}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-success">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-success" />
              {t.connected}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            {/* o agente trabalhando */}
            <div className="rounded-md border border-line bg-bg p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <Bot aria-hidden="true" className="h-4 w-4 text-purple-text" />
                  {t.agentTitle}
                </p>
                <span className="flex items-center gap-1.5 text-xs text-accent">
                  <span aria-hidden="true" className="console-pulse h-2 w-2 rounded-full bg-yellow" />
                  {t.agentState}
                </span>
              </div>
              <ol className="mt-3 grid gap-2 text-[13px] leading-snug">
                {t.log.map((line, index) => (
                  <li key={line} className={cn("flex items-start gap-2", index === last ? "text-ink" : "text-muted")}>
                    {index === last ? (
                      <span aria-hidden="true" className="console-spin mt-[3px] h-3 w-3 shrink-0 rounded-full border-2 border-yellow border-t-transparent" />
                    ) : (
                      <Check aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0 text-success" />
                    )}
                    {line}
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid content-start gap-3">
              {/* o progresso do teste no navegador */}
              <div className="rounded-md border border-line bg-bg p-3">
                <p className={PANEL_LABEL}>{t.progressTitle}</p>
                <p className="mt-1.5 text-[13px]">{t.progressStep}</p>
                <div aria-hidden="true" className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-surface-strong">
                  <div className="console-progress h-full rounded-full bg-action" />
                </div>
              </div>
              {/* os problemas encontrados */}
              <div className="rounded-md border border-line bg-bg p-3">
                <p className={PANEL_LABEL}>
                  {t.issuesTitle} · <span className="text-critical">{t.issues.length}</span>
                </p>
                <ul className="mt-2 grid gap-2 text-[12.5px] leading-snug">
                  {t.issues.map(({ level, text }) => (
                    <li key={text} className="flex items-start gap-2">
                      {level === "critical" ? (
                        <CircleAlert aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0 text-critical" />
                      ) : (
                        <TriangleAlert aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0 text-warning" />
                      )}
                      <span className="font-mono">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* o relatório */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-line bg-bg px-3 py-2.5">
            <span className="flex min-w-0 items-start gap-2">
              <FileSearch aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span className="text-[13px]">
                <strong>{t.reportTitle}:</strong> <span className="text-muted">{t.reportText}</span>
              </span>
            </span>
            <span aria-hidden="true" className="rounded-full bg-yellow px-3 py-1 text-xs font-bold text-black">
              {t.reportAction}
            </span>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[13px] text-muted lg:text-left">{t.caption}</figcaption>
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

      {/* ---------- 1. hero: a promessa, as duas ações e a tela do produto ---------- */}
      <section aria-labelledby="hero-heading" className="zone-blast relative overflow-hidden border-b border-line">
        <div className="container-page grid items-center gap-12 pb-20 pt-16 sm:pb-24 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 lg:pb-28 lg:pt-24">
          <div className="text-center lg:text-left">
            <p className="enter flex justify-center lg:justify-start" style={enter(0)}>
              <span className="tag tag-purple">{t.hero.tag}</span>
            </p>
            <h1 id="hero-heading" className="enter mt-6 text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[3.5rem] lg:text-[3.3rem] xl:text-[3.6rem]" style={enter(80)}>
              {markPhrase(t.hero.h1, t.hero.h1Mark)}
            </h1>
            <p className="enter mt-5 text-xl font-semibold sm:text-2xl" style={enter(140)}>
              {t.hero.sub}
            </p>
            <p className="enter mx-auto mt-4 max-w-[58ch] text-lg text-muted lg:mx-0" style={enter(200)}>
              {t.hero.description}
            </p>
            <div className="enter mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start" style={enter(260)}>
              <Link href={localePath(locale, FIX_PATH)} data-cta="hero_fix" className={buttonClasses("primary", "lg")}>
                {t.hero.ctaPrimary}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a href={`#${HOW_ANCHOR}`} data-cta="hero_how_it_works" className={buttonClasses("ghost", "lg", "!border-line-strong text-ink hover:text-ink")}>
                {t.hero.ctaSecondary}
              </a>
            </div>
            <p className="enter mt-6 text-[15px] text-muted" style={enter(320)}>
              <span className="font-semibold text-success">{t.hero.liveLead}</span> {t.hero.liveText}{" "}
              <a href={startHref} data-cta="hero_free_check" className="font-semibold text-accent">
                {t.hero.liveLink}
              </a>
            </p>
          </div>

          <div className="enter" style={enter(200)}>
            <AgentConsole locale={locale} />
          </div>
        </div>

        {/* para quem é: as ferramentas de quem constrói com IA */}
        <div className="container-page pb-12 text-center">
          <p className="text-[15px] text-muted">{t.hero.builtFor}</p>
          <ul className="mx-auto mt-3 flex max-w-3xl flex-wrap items-center justify-center gap-x-7 gap-y-2 font-display text-[17px] font-extrabold tracking-[-0.01em] text-purple-text">
            {TOOLS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 2. como funciona: os quatro passos ---------- */}
      <section id={HOW_ANCHOR} aria-labelledby="how-heading" className="container-page scroll-mt-20 py-20 sm:py-28">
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
              <Reveal as="li" key={title} delay={index * 70} className="flex flex-col rounded-md border border-line bg-card p-5">
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-2xl font-extrabold text-accent">0{index + 1}</span>
                  <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface">
                    <Icon className="h-5 w-5 text-purple-text" />
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-[15px] text-muted">{text}</p>
              </Reveal>
            );
          })}
        </ol>
        <p className="mt-8 flex max-w-3xl items-start gap-2 text-[15px]">
          <PixelIcon name="pass" size={14} className="mt-1 shrink-0 text-success" />
          {t.how.today}
        </p>
      </section>

      {/* ---------- 3. Agent, Cloud e Workbench: um sistema conectado ---------- */}
      <section id="platform" aria-labelledby="system-heading" className="border-y border-line bg-surface">
        <div className="container-page py-20 sm:py-28">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">{t.system.eyebrow}</p>
            <h2 id="system-heading" className={H2}>
              {t.system.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{t.system.sub}</p>
          </Reveal>
          <ul className="system-grid mt-12 grid gap-4 lg:grid-cols-3 lg:gap-8">
            {t.system.parts.map(({ name, tagline, text, status, today }, index) => {
              const Icon = SYSTEM_ICONS[index];
              return (
                <Reveal as="li" key={name} delay={index * 70} className={cn("system-node relative flex flex-col rounded-md border bg-card p-6", index === 0 ? "border-2 border-action" : "border-line")}>
                  <div className="flex items-center justify-between gap-3">
                    <span aria-hidden="true" className={cn("inline-flex h-11 w-11 items-center justify-center rounded-lg", index === 0 ? "bg-action text-on-action" : "border border-line bg-surface text-accent")}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-bold", PART_STATUS[status])}>{t.system.statusLabel[status]}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-bold">
                    {SITE_NAME} {name}
                  </h3>
                  <p className="mt-2 text-lg font-semibold text-accent">{tagline}</p>
                  <p className="mt-3 text-[15px] text-muted">{text}</p>
                  <p className="mt-auto border-t border-line pt-4 text-[14px]">
                    <span className="font-bold">{t.system.todayLabel}:</span> <span className="text-muted">{today}</span>
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- 4. privacidade: só o que o código faz de verdade ---------- */}
      <section id="privacy" aria-labelledby="privacy-heading" className="container-page py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{t.privacy.eyebrow}</p>
            <h2 id="privacy-heading" className={H2}>
              {t.privacy.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{t.privacy.sub}</p>
            <Link href="/privacy" className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold">
              {t.privacy.link}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
            {t.privacy.items.map(({ title, text }, index) => {
              const Icon = PRIVACY_ICONS[index];
              return (
                <li key={title} className="bg-card p-6">
                  <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
                  <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 text-[15px] text-muted">{text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- 5. o que está disponível hoje, em desenvolvimento e planejado ---------- */}
      <section id="status" aria-labelledby="status-heading" className="border-y border-line bg-surface">
        <div className="container-page py-20 sm:py-28">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{t.status.eyebrow}</p>
            <h2 id="status-heading" className={H2}>
              {t.status.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{t.status.sub}</p>
          </Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr_1fr]">
            {t.status.columns.map(({ label, items }, index) => {
              const s = STATUS_STYLE[index];
              return (
                <Reveal key={label} delay={index * 70} className={cn("rounded-md border bg-card p-6", index === 0 ? "border-2 border-success" : "border-line")}>
                  <h3 className={cn("flex items-center gap-2 border-b pb-3 font-pixel text-base font-bold uppercase tracking-[0.06em]", s.tone, s.border)}>
                    <span aria-hidden="true" className={cn("h-2.5 w-2.5 rounded-full", s.dot)} />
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
        </div>
      </section>

      {/* ---------- 6. preços: o grátis e o Founding Customers (o que existe hoje) ---------- */}
      <section id={PRICING_ANCHOR} aria-labelledby="pricing-heading" className="container-page scroll-mt-20 py-20 sm:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t.plans.eyebrow}</p>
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
              <div className="mt-4">
                <FoundingCheckoutButton label={t.plans.founding.cta} locale={locale} />
              </div>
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
      </section>

      {/* ---------- 7. dúvidas ---------- */}
      <section id="faq" aria-labelledby="faq-heading" className="border-y border-line bg-surface">
        <div className="container-page grid gap-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
          <h2 id="faq-heading" className="text-3xl font-bold sm:text-[2.75rem] sm:leading-[1.1]">
            {t.faqTitle}
          </h2>
          <FaqList items={t.faq} />
        </div>
      </section>

      {/* ---------- 8. convite final: o plano pago e, para quem quer olhar de graça, o teste das páginas públicas ---------- */}
      <section id={EARLY_ACCESS_ANCHOR} aria-labelledby="final-heading" className="container-page scroll-mt-20 py-20 sm:py-28">
        <div className="zone-blast grid items-start gap-10 rounded-md border border-line-strong p-6 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 id="final-heading" className="text-3xl font-bold sm:text-[2.75rem] sm:leading-[1.1]">
              {t.final.title}
            </h2>
            <p className="mt-4 max-w-prose text-lg text-muted">{t.final.text}</p>
            <div className="mt-6 max-w-md">
              <FoundingCheckoutButton label={t.final.submit} locale={locale} />
              <p className="mt-3 text-[15px] text-muted">
                <strong className="text-ink">
                  <FoundingPriceText locale={locale} />
                </strong>
                {t.final.terms}
              </p>
            </div>
          </div>
          <div id={START_ANCHOR} className="scroll-mt-28 lg:border-l lg:border-line lg:pl-10">
            <h3 className="text-xl font-semibold">{t.final.checkTitle}</h3>
            <p className="mt-2 text-[15px] text-muted">{t.final.checkText}</p>
            <CheckForm source="home_final" locale={locale} className="mt-5" />
            <p className="mt-5 text-[15px] text-muted">
              {t.final.signupLead}{" "}
              <Link href="/check/signup" data-cta="home_signup_test" className="font-semibold text-accent">
                {t.final.signupLink}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
