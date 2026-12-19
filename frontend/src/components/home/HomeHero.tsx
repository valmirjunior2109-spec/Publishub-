"use client";

import type { ReactNode } from "react";
import { ArrowRight, Bot, Code2, CreditCard, House, LayoutDashboard, Link2, LogIn, Server, Terminal } from "lucide-react";
import { CheckForm } from "@/components/check/CheckForm";
import { LogoMark } from "@/components/Logo";
import { PipelineHero, type PipelineNode } from "@/components/ui/pipeline-hero";
import { HOME_COPY } from "@/content/home";
import { FOUNDING_PLAN_ON_SALE } from "@/lib/founding";
import type { Locale } from "@/lib/i18n";

/**
 * O hero da home (2026-12-19): a promessa, o teste grátis e, embaixo, o fluxo do produto: as páginas e requisições
 * do app entram, o cartão mostra o que quebrou e a evidência sai para o agente de código. Os exemplos são inventados
 * e a legenda diz isso. Os textos vêm de content/home.tsx; aqui só os ícones e a montagem.
 */

const ICON = "h-[18px] w-[18px]";
const SOURCE_ICONS: Record<string, ReactNode> = {
  home: <House className={ICON} aria-hidden="true" />,
  login: <LogIn className={ICON} aria-hidden="true" />,
  dashboard: <LayoutDashboard className={ICON} aria-hidden="true" />,
  api: <Server className={ICON} aria-hidden="true" />,
  pricing: <CreditCard className={ICON} aria-hidden="true" />,
};
const DESTINATION_ICONS: Record<string, ReactNode> = {
  claude: <Terminal className={ICON} aria-hidden="true" />,
  cursor: <Code2 className={ICON} aria-hidden="true" />,
  agent: <Bot className={ICON} aria-hidden="true" />,
  report: <Link2 className={ICON} aria-hidden="true" />,
};

export function HomeHero({ locale, tools, howHref }: { locale: Locale; tools: string[]; howHref: string }) {
  const t = HOME_COPY[locale].hero;
  const p = t.pipeline;
  const sources: PipelineNode[] = p.sources.map((n) => ({ ...n, role: "source", icon: SOURCE_ICONS[n.id] }));
  const destinations: PipelineNode[] = p.destinations.map((n) => ({ ...n, role: "destination", icon: DESTINATION_ICONS[n.id] }));
  const [before, after] = t.h1.split(t.h1Mark);

  return (
    <PipelineHero
      className="zone-hero border-b border-line"
      tag={
        <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1 text-[13px] font-medium text-ink shadow-card">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[color:var(--brand-green)]" />
          {t.tag}
        </span>
      }
      headline={
        <>
          {before}
          <span className="hero-mark">{t.h1Mark}</span>
          {after}
        </>
      }
      subtitle={t.sub}
      action={
        <div id="start" className="scroll-mt-28">
          <CheckForm source="home_hero" locale={locale} submitLabel={t.ctaPrimary} />
          <p className="mt-3 text-center">
            <a href={howHref} data-cta="hero_how_it_works" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink no-underline hover:underline">
              {t.ctaSecondary}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </p>
          {FOUNDING_PLAN_ON_SALE && (
            <p className="text-center text-[15px] text-muted">
              {t.planLead}{" "}
              <a href="#founding-plan" data-cta="hero_founding" className="font-semibold text-accent">
                {t.planLink}
              </a>
            </p>
          )}
        </div>
      }
      checkLabel={p.check}
      fixLabel={p.fix}
      presets={p.presets}
      sources={sources}
      destinations={destinations}
      badge={<LogoMark size={26} />}
      labels={p.labels}
      caption={p.caption}
      stripLabel={t.builtFor}
      stripItems={tools}
    />
  );
}
