import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Bot, Film, ListChecks } from "lucide-react";
import { CheckForm } from "@/components/check/CheckForm";
import { CheckStatsLine } from "@/components/check/CheckStatsLine";
import { ReportPreview } from "@/components/check/ReportPreview";
import { WaitlistTracker } from "@/components/waitlist/WaitlistTracker";
import { PLATFORMS, platformBySlug } from "@/lib/platforms";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

/**
 * As páginas de destino dos anúncios (Google Ads, Reddit Ads): getpublishub.com/go/<ferramenta> e /go/app.
 * Uma ação só (colar a URL), a promessa do anúncio repetida, uma prévia do relatório ao lado e quem está por trás.
 * Fora da busca (noindex) e do sitemap: a página de busca de cada ferramenta continua em /app-checker/<slug>.
 */

export const dynamicParams = false;

const GENERIC = "app";

export function generateStaticParams() {
  return [{ slug: GENERIC }, ...PLATFORMS.map((p) => ({ slug: p.slug }))];
}

function copyFor(slug: string) {
  if (slug === GENERIC)
    return {
      name: null,
      example: "myapp.vercel.app",
      title: "Is your AI-built app broken right now?",
      sub: "Your agent changed 40 files yesterday. Did signup survive? Paste your app's URL: a real browser opens every page and shows you what's broken, in about a minute.",
    };
  const platform = platformBySlug(slug);
  if (!platform) return null;
  return {
    name: platform.name,
    example: platform.example,
    title: `Is your ${platform.name} app broken right now?`,
    sub: `Your last prompt may have broken a page you didn't touch. Paste your app's URL: a real browser opens every page and shows you what's broken, in about a minute.`,
  };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const copy = copyFor((await params).slug);
  if (!copy) return {};
  return {
    title: `${copy.title} · ${SITE_NAME}`,
    description: copy.sub,
    robots: { index: false, follow: false },
  };
}

const GETS = [
  { icon: ListChecks, title: "What broke, and where", text: "Crashes, failed requests, 404 screens and pages that don't load, each with the page and the error." },
  { icon: Bot, title: "A prompt for your agent", text: "Paste it into Lovable, Cursor or Claude Code: every problem, the evidence and where to start." },
  { icon: Film, title: "A replay of the visit", text: "An animated GIF of every page we opened, with the one that broke marked in red." },
];

export default async function AdLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const copy = copyFor(slug);
  if (!copy) notFound();

  return (
    <>
      <WaitlistTracker />
      <section aria-labelledby="go-heading" className="zone-blast relative overflow-hidden border-b border-line">
        <div className="container-page grid items-center gap-12 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div className="text-center lg:text-left">
            <h1 id="go-heading" className="text-[2.3rem] font-extrabold leading-[1.06] tracking-[-0.02em] sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mx-auto mt-5 max-w-[56ch] text-lg text-muted lg:mx-0">{copy.sub}</p>
            <div className="mx-auto mt-8 max-w-xl text-left lg:mx-0">
              <CheckForm source={`go_${slug}`} placeholder={copy.example} submitLabel="Check my app free" />
            </div>
            <CheckStatsLine className="mx-auto mt-4 max-w-xl lg:mx-0" />
            <p className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-3 text-sm text-muted lg:mx-0 lg:justify-start">
              <Image src="/founder/valmir.jpg" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full border border-line-strong object-cover" />
              <span>
                Built by <span className="font-semibold text-ink">Valmir</span>, founder of {SITE_NAME}. Questions:{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-ink">
                  {SUPPORT_EMAIL}
                </a>
              </span>
            </p>
          </div>
          <ReportPreview host={copy.example.replace("myapp", "acme-notes")} caption="Example report for a made-up app. Yours shows what we find on your pages." />
        </div>
      </section>

      <section aria-labelledby="gets-heading" className="container-page py-14 sm:py-20">
        <h2 id="gets-heading" className="text-2xl font-bold sm:text-3xl">
          What you get
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {GETS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-md border border-line bg-card p-5">
              <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1.5 text-[15px] text-muted">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[15px] text-muted">
          The summary is free: how many problems, what kind, and the most serious one in full. The full report, with every problem, the agent prompt and the replay, is a one-time US$ 9.
        </p>
      </section>
    </>
  );
}
