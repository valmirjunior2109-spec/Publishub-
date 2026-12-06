import { cronAuthorized } from "@/lib/server/cron";
import { buildFunnelReport, renderFunnelReport, sendFunnelReport } from "@/lib/server/funnel-report";
import { errorJson, json } from "@/lib/server/request";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * GET (o agendamento semanal da Vercel, vercel.json → crons: segunda, 9h de Brasília) → { sent }.
 * Monta o relatório do funil dos últimos 7 dias e manda para o dono (REPORT_TO_EMAIL, senão o e-mail do admin).
 * Com ?dry=1, só devolve o relatório e o texto do e-mail, sem enviar (para conferir com o CRON_SECRET na mão).
 */
export async function GET(request: Request) {
  if (!cronAuthorized(request)) return errorJson("Not allowed.", 401, "UNAUTHORIZED");
  try {
    const now = new Date();
    const report = await buildFunnelReport(now);
    if (new URL(request.url).searchParams.get("dry") === "1") return json({ report, email: renderFunnelReport(report, now) });
    const sent = await sendFunnelReport(report, now);
    if (!sent) console.error("funnel report not sent (is RESEND_API_KEY set?)");
    return json({ sent });
  } catch (error) {
    console.error("funnel report failed", error);
    return errorJson("Funnel report failed.", 500, "REPORT_ERROR");
  }
}
