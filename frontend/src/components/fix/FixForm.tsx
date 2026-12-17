"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PixelLoader } from "@/components/ui/Pixel";
import { FIX_COPY } from "@/content/fix";
import { track } from "@/lib/analytics";
import { attribution, sendFunnelEvent } from "@/lib/funnel";
import { FIX_PLATFORM_LABELS, FIX_PLATFORMS, FIX_PROBLEM_MAX } from "@/lib/fix";
import { apiError, type Locale } from "@/lib/i18n";

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const SELECT =
  "min-h-11 w-full rounded-md border border-line-strong bg-card px-3 text-base text-ink disabled:cursor-not-allowed disabled:bg-surface";

/**
 * O pedido do Publishub Fix: e-mail, URL, onde foi feito e o que quebrou → POST /api/fix/checkout → Stripe Checkout.
 * A página lê ?url=, ?check= e ?from= (o relatório do /check manda a pessoa para cá com o app já preenchido) e passa aqui.
 */
export function FixForm({ locale, presetUrl, checkId = null, source = "fix" }: { locale: Locale; presetUrl?: string; checkId?: string | null; source?: string }) {
  const t = FIX_COPY[locale].form;
  const ids = { email: useId(), url: useId(), platform: useId(), problem: useId(), hint: useId(), error: useId() };
  const [email, setEmail] = useState("");
  const [url, setUrl] = useState(presetUrl ?? "");
  const [platform, setPlatform] = useState("");
  const [problem, setProblem] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const opened = useRef(0);

  useEffect(() => {
    opened.current = Date.now();
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setError(t.needEmail);
    if (!url.trim()) return setError(t.needUrl);
    if (problem.trim().length < 10) return setError(t.needProblem);
    setBusy(true);
    setError(null);
    sendFunnelEvent("cta_click", "fix_checkout");
    track("fix_checkout_started", { source, platform: platform || null });
    try {
      const response = await fetch("/api/fix/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          appUrl: url.trim(),
          platform: platform || null,
          problem: problem.trim(),
          checkId,
          source,
          locale,
          utm: attribution().utm,
          elapsedMs: Date.now() - opened.current,
          website,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { url?: string; error?: { message?: string; code?: string } };
      if (!response.ok || !data.url) throw new Error(apiError(locale, data.error, t.error));
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={(e) => void submit(e)} noValidate aria-describedby={error ? ids.error : undefined}>
      <label htmlFor={ids.email} className="block font-semibold">
        {t.email}
      </label>
      <Input
        id={ids.email}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={254}
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t.emailPlaceholder}
        disabled={busy}
        className="mt-1.5"
      />

      <label htmlFor={ids.url} className="mt-5 block font-semibold">
        {t.url}
      </label>
      <Input
        id={ids.url}
        type="text"
        inputMode="url"
        autoComplete="url"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={300}
        required
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder={t.urlPlaceholder}
        disabled={busy}
        className="mt-1.5 font-mono"
      />

      <label htmlFor={ids.platform} className="mt-5 block font-semibold">
        {t.platform}
      </label>
      <select id={ids.platform} value={platform} onChange={(e) => setPlatform(e.target.value)} disabled={busy} className={`mt-1.5 ${SELECT}`}>
        <option value="">{t.platformNone}</option>
        {FIX_PLATFORMS.map((p) => (
          <option key={p} value={p}>
            {FIX_PLATFORM_LABELS[p]}
          </option>
        ))}
      </select>

      <label htmlFor={ids.problem} className="mt-5 block font-semibold">
        {t.problem}
      </label>
      <p id={ids.hint} className="text-[15px] text-muted">
        {t.problemHint}
      </p>
      <textarea
        id={ids.problem}
        rows={5}
        maxLength={FIX_PROBLEM_MAX}
        required
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder={t.problemPlaceholder}
        aria-describedby={ids.hint}
        disabled={busy}
        className="mt-1.5 w-full rounded-md border border-line-strong bg-card px-3 py-2 text-base text-ink placeholder:text-muted disabled:cursor-not-allowed disabled:bg-surface"
      />

      {/* armadilha para robôs: invisível para gente, preenchida por bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <Button type="submit" size="lg" disabled={busy} className="mt-6 h-auto w-full !whitespace-normal py-3 text-center">
        {busy ? (
          <>
            <PixelLoader />
            {t.busy}
          </>
        ) : (
          <>
            {t.submit}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </>
        )}
      </Button>
      <p id={ids.error} role="alert" className={error ? "mt-2 font-semibold text-critical" : "sr-only"}>
        {error ?? ""}
      </p>
      <p className="mt-3 text-[15px] text-muted">{t.after}</p>
    </form>
  );
}
