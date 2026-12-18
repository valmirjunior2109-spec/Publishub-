import { AlertTriangle, Bot, CircleAlert, CircleCheck } from "lucide-react";

/**
 * Uma prévia do relatório ao lado do formulário, para quem chega por anúncio ver o que recebe antes de colar a URL.
 * É uma ilustração com um app inventado, e a legenda diz isso. Os problemas são do tipo que o teste encontra de verdade.
 */

const ISSUES = [
  { tone: "fail", icon: CircleAlert, title: "Broken page", text: "/pricing shows a 404 screen", where: "linked from the home page" },
  { tone: "fail", icon: CircleAlert, title: "JavaScript crash", text: "TypeError: Cannot read properties of undefined (reading 'plan')", where: "/dashboard" },
  { tone: "warn", icon: AlertTriangle, title: "Failed request", text: "GET /rest/v1/notes → 401", where: "Supabase, on /app" },
] as const;

const TONE = { fail: "text-critical", warn: "text-warning" } as const;

export function ReportPreview({ host, caption }: { host: string; caption: string }) {
  return (
    <figure aria-label="Example report" className="w-full text-left">
      <div className="overflow-hidden rounded-lg border border-line-strong bg-card shadow-pixel-lg">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-bg px-4 py-3">
          <span className="truncate font-mono text-xs text-muted">Report · {host}</span>
          <span className="shrink-0 rounded-sm border border-critical px-2 py-0.5 text-xs font-semibold text-critical">3 problems</span>
        </div>
        <div className="grid gap-3 p-4 sm:p-5">
          <p className="flex items-center gap-2 text-sm">
            <CircleCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-success" />
            <span>Home page loads · 1.2 s · HTTPS</span>
          </p>
          <ul className="grid gap-2.5">
            {ISSUES.map(({ tone, icon: Icon, title, text, where }) => (
              <li key={title} className="rounded-md border border-line bg-bg p-3">
                <p className={`flex items-center gap-2 text-sm font-semibold ${TONE[tone]}`}>
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  {title}
                </p>
                <p className="mt-1 break-words font-mono text-[12.5px] text-ink">{text}</p>
                <p className="mt-0.5 text-xs text-muted">{where}</p>
              </li>
            ))}
          </ul>
          <p className="flex items-start gap-2 rounded-md border border-purple-text/40 bg-bg p-3 text-[13px] text-purple-text">
            <Bot aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Prompt for your agent, ready to paste: every problem, the evidence and where to start.</span>
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[13px] text-muted lg:text-left">{caption}</figcaption>
    </figure>
  );
}
