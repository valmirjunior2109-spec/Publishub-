import { SITE_URL } from "@/lib/site";
import { db } from "./db";
import { foundingSpots } from "./founding";
import { escapeHtml, ownerEmail, sendEmail } from "./notify";

/**
 * O relatório semanal do funil, por e-mail para o dono: dos visitantes aos Founding Customers, a semana contra
 * a anterior, de onde veio cada inscrição e o que precisa de resposta. Só lê o banco (reaproveita public.waitlist_report
 * e conta as outras tabelas); as partes cuja tabela ainda não existe (ex.: a sequência de e-mails) ficam de fora.
 */

const DAY = 86400_000;

interface WaitlistTotals {
  signups: number;
  visitors: number;
  page_views: number;
  cta_clicks: number;
  share_clicks: number;
  referrals: number;
  from_check: number;
  app_checks: number;
  app_checks_done: number;
}
interface WaitlistReport {
  totals: WaitlistTotals;
  sources: { source: string; visitors: number; page_views: number; signups: number }[];
  campaigns: { source: string; medium: string | null; campaign: string | null; content: string | null; signups: number }[];
  flows: { priority_flow: string; signups: number }[];
}

export interface Pending {
  email: string;
  flow: string;
  app_url: string | null;
  paying: string | null;
  created_at: string;
}

export interface FunnelReport {
  from: string;
  to: string;
  week: WaitlistTotals;
  previous: WaitlistTotals;
  sources: { source: string; visitors: number; signups: number }[];
  campaigns: { label: string; signups: number }[];
  flows: { flow: string; signups: number }[];
  verification: { week: number; previous: number; waiting: Pending[] };
  founding: { reservations: number; subscriptions: number; previousReservations: number; previousSubscriptions: number; spotsLeft: number | null; spotsTotal: number | null };
  monitors: { week: number; previous: number };
  feedback: { would_use: number; maybe: number; not_for_me: number };
  /** null quando a sequência de e-mails ainda não está no banco */
  nurture: { sent: Record<string, number>; unsubscribed: number } | null;
  waitlistTotal: number;
}

async function waitlistReport(since: Date): Promise<WaitlistReport> {
  const { data, error } = await db().rpc("waitlist_report", { p_since: since.toISOString() });
  if (error) throw error;
  return data as WaitlistReport;
}

/** Linhas criadas na janela [from, to). */
async function countBetween(table: string, from: Date, to: Date, notNull?: string): Promise<number> {
  const q = db().from(table).select("id", { count: "exact", head: true }).gte("created_at", from.toISOString()).lt("created_at", to.toISOString());
  const { count, error } = await (notNull ? q.not(notNull, "is", null) : q);
  if (error) throw error;
  return count ?? 0;
}

const minus = (a: WaitlistTotals, b: WaitlistTotals): WaitlistTotals =>
  Object.fromEntries(Object.keys(a).map((k) => [k, Math.max(0, (b[k as keyof WaitlistTotals] ?? 0) - (a[k as keyof WaitlistTotals] ?? 0))])) as unknown as WaitlistTotals;

async function nurtureStats(from: Date, to: Date): Promise<FunnelReport["nurture"]> {
  const sends = await db().from("nurture_sends").select("kind").gte("sent_at", from.toISOString()).lt("sent_at", to.toISOString()).limit(10000);
  if (sends.error) return null; // a migração da sequência ainda não rodou
  const sent: Record<string, number> = {};
  for (const r of sends.data ?? []) sent[r.kind as string] = (sent[r.kind as string] ?? 0) + 1;
  const unsub = await db().from("waitlist").select("id", { count: "exact", head: true }).gte("unsubscribed_at", from.toISOString()).lt("unsubscribed_at", to.toISOString());
  return { sent, unsubscribed: unsub.error ? 0 : (unsub.count ?? 0) };
}

export async function buildFunnelReport(now = new Date()): Promise<FunnelReport> {
  const weekAgo = new Date(now.getTime() - 7 * DAY);
  const twoWeeksAgo = new Date(now.getTime() - 14 * DAY);

  const [week, twoWeeks, total] = await Promise.all([waitlistReport(weekAgo), waitlistReport(twoWeeksAgo), db().from("waitlist").select("id", { count: "exact", head: true })]);

  const [verWeek, verPrev, waiting, resWeek, resPrev, subWeek, subPrev, monWeek, monPrev, feedbackRows, spots, nurture] = await Promise.all([
    countBetween("verification_requests", weekAgo, now),
    countBetween("verification_requests", twoWeeksAgo, weekAgo),
    db().from("verification_requests").select("email,flow,app_url,paying,created_at").eq("status", "new").order("created_at", { ascending: true }).limit(20),
    countBetween("founding_commitments", weekAgo, now),
    countBetween("founding_commitments", twoWeeksAgo, weekAgo),
    countBetween("founding_subscriptions", weekAgo, now),
    countBetween("founding_subscriptions", twoWeeksAgo, weekAgo),
    countBetween("monitors", weekAgo, now, "confirmed_at"),
    countBetween("monitors", twoWeeksAgo, weekAgo, "confirmed_at"),
    db().from("proposal_feedback").select("verdict").gte("created_at", weekAgo.toISOString()).limit(5000),
    foundingSpots(),
    nurtureStats(weekAgo, now),
  ]);
  if (waiting.error) throw waiting.error;
  if (feedbackRows.error) throw feedbackRows.error;

  const feedback = { would_use: 0, maybe: 0, not_for_me: 0 };
  for (const r of feedbackRows.data ?? []) if (r.verdict in feedback) feedback[r.verdict as keyof typeof feedback] += 1;

  return {
    from: weekAgo.toISOString(),
    to: now.toISOString(),
    week: week.totals,
    previous: minus(week.totals, twoWeeks.totals),
    sources: week.sources.filter((s) => s.visitors > 0 || s.signups > 0).slice(0, 8).map(({ source, visitors, signups }) => ({ source, visitors, signups })),
    campaigns: week.campaigns
      .filter((c) => c.campaign)
      .slice(0, 8)
      .map((c) => ({ label: [c.source, c.campaign, c.content].filter(Boolean).join(" / "), signups: c.signups })),
    flows: week.flows.filter((f) => f.priority_flow !== "not_given").map((f) => ({ flow: f.priority_flow, signups: f.signups })),
    verification: { week: verWeek, previous: verPrev, waiting: (waiting.data ?? []) as Pending[] },
    founding: { reservations: resWeek, subscriptions: subWeek, previousReservations: resPrev, previousSubscriptions: subPrev, spotsLeft: spots?.left ?? null, spotsTotal: spots?.limit ?? null },
    monitors: { week: monWeek, previous: monPrev },
    feedback,
    nurture,
    waitlistTotal: total.count ?? 0,
  };
}

// ---------------------------------------------------------------- o e-mail

const pct = (num: number, den: number) => (den > 0 ? `${((num / den) * 100).toFixed(1).replace(".", ",")}%` : "-");

function delta(now: number, before: number): string {
  if (now === before) return "igual à semana anterior";
  const diff = now - before;
  return `${diff > 0 ? "+" : ""}${diff} vs semana anterior`;
}

const NURTURE_LABEL: Record<string, string> = {
  welcome: "boas-vindas",
  run_check: "rode o Check",
  founding: "oferta Founding",
  lesson: "educativo",
  last_call: "últimas vagas",
  check_followup: "sobre o teste",
};

const hoursAgo = (iso: string, now: Date) => Math.floor((now.getTime() - Date.parse(iso)) / 3600_000);

/** O que pede ação nesta semana, em ordem de importância. */
function actions(r: FunnelReport, now: Date): string[] {
  const out: string[] = [];
  const late = r.verification.waiting.filter((p) => hoursAgo(p.created_at, now) >= 24);
  if (r.verification.waiting.length) {
    out.push(
      `${r.verification.waiting.length} pedido(s) de verificação grátis esperando resposta${late.length ? ` (${late.length} há mais de 24 h: o prometido é 48 h)` : ""}. É o caminho mais curto para um Founding Customer.`,
    );
  }
  const best = [...r.sources].filter((s) => s.signups > 0).sort((a, b) => b.signups - a.signups)[0];
  if (best) out.push(`O canal que mais trouxe inscrições foi "${best.source}" (${best.signups}). Vale repetir o que funcionou nele.`);
  const leaky = [...r.sources].filter((s) => s.visitors >= 20 && s.signups === 0).sort((a, b) => b.visitors - a.visitors)[0];
  if (leaky) out.push(`"${leaky.source}" trouxe ${leaky.visitors} visitantes e nenhuma inscrição: a página onde eles chegam combina com o que o post promete?`);
  if (r.week.app_checks_done > 0 && r.week.from_check === 0) out.push(`${r.week.app_checks_done} testes concluídos e nenhuma inscrição pelo teste: o convite no relatório pode estar fraco.`);
  if (r.nurture && r.nurture.unsubscribed >= 3 && r.nurture.unsubscribed > (Object.values(r.nurture.sent).reduce((a, b) => a + b, 0) || 1) * 0.05)
    out.push(`${r.nurture.unsubscribed} descadastros na sequência de e-mails (mais de 5% dos envios): revise o e-mail que mais saiu.`);
  if (!out.length) out.push("Nada urgente. Semana tranquila: bom momento para conversar com quem respondeu os e-mails.");
  return out;
}

type Section = { title: string; rows: [string, string][] } | { title: string; items: string[] };

function sections(r: FunnelReport, now: Date): Section[] {
  const w = r.week;
  const p = r.previous;
  const list: Section[] = [
    { title: "O que fazer", items: actions(r, now) },
    {
      title: "O funil da semana",
      rows: [
        ["Visitantes", `${w.visitors} (${delta(w.visitors, p.visitors)})`],
        ["Testes grátis concluídos", `${w.app_checks_done} de ${w.app_checks} (${delta(w.app_checks_done, p.app_checks_done)})`],
        ["Inscrições na lista", `${w.signups} (${delta(w.signups, p.signups)}) · ${pct(w.signups, w.visitors)} dos visitantes`],
        ["  pelo teste grátis", String(w.from_check)],
        ["  por indicação", String(w.referrals)],
        ["Pedidos de verificação grátis", `${r.verification.week} (${delta(r.verification.week, r.verification.previous)})`],
        ["Founding: reservas", `${r.founding.reservations} (${delta(r.founding.reservations, r.founding.previousReservations)})`],
        ["Founding: assinaturas", `${r.founding.subscriptions} (${delta(r.founding.subscriptions, r.founding.previousSubscriptions)})`],
        ["Vagas Founding restantes", r.founding.spotsLeft === null ? "-" : `${r.founding.spotsLeft} de ${r.founding.spotsTotal}`],
        ["Monitores ligados", `${r.monitors.week} (${delta(r.monitors.week, r.monitors.previous)})`],
        ["Lista de espera (total)", String(r.waitlistTotal)],
      ],
    },
  ];
  if (r.sources.length) list.push({ title: "De onde vieram", rows: r.sources.map((s) => [s.source, `${s.visitors} visitantes · ${s.signups} inscrições · ${pct(s.signups, s.visitors)}`]) });
  if (r.campaigns.length) list.push({ title: "Campanhas (UTM)", rows: r.campaigns.map((c) => [c.label, `${c.signups} inscrições`]) });
  if (r.flows.length) list.push({ title: "O fluxo que querem testar", rows: r.flows.map((f) => [f.flow, String(f.signups)]) });
  const fb = r.feedback;
  if (fb.would_use + fb.maybe + fb.not_for_me > 0) list.push({ title: "Opinião sobre a proposta", rows: [["Usaria", String(fb.would_use)], ["Talvez", String(fb.maybe)], ["Não é para mim", String(fb.not_for_me)]] });
  if (r.nurture) {
    const sent = Object.entries(r.nurture.sent);
    list.push({
      title: "Sequência de e-mails",
      rows: [...sent.map(([k, n]) => [NURTURE_LABEL[k] ?? k, String(n)] as [string, string]), ["Visitas vindas dos e-mails", String(r.sources.find((s) => s.source === "email")?.visitors ?? 0)], ["Descadastros", String(r.nurture.unsubscribed)]],
    });
  }
  if (r.verification.waiting.length) {
    list.push({
      title: "Pedidos esperando resposta",
      items: r.verification.waiting.map((v) => `${v.email} · ${v.flow}${v.app_url ? ` · ${v.app_url}` : ""}${v.paying ? ` · ${v.paying}` : ""} · há ${hoursAgo(v.created_at, now)} h`),
    });
  }
  return list;
}

export function renderFunnelReport(r: FunnelReport, now = new Date()): { subject: string; text: string; html: string } {
  const fmt = (iso: string) => new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "America/Sao_Paulo" });
  const period = `${fmt(r.from)} a ${fmt(r.to)}`;
  const subject = `Funil da semana (${period}): ${r.week.signups} inscrições, ${r.verification.week} pedidos, ${r.founding.reservations + r.founding.subscriptions} Founding`;
  const secs = sections(r, now);
  const admin = `${SITE_URL}/admin`;

  const text = [
    `Funil da Publishub, ${period}`,
    ...secs.map((s) => `\n${s.title.toUpperCase()}\n${"rows" in s ? s.rows.map(([k, v]) => `${k}: ${v}`).join("\n") : s.items.map((i) => `- ${i}`).join("\n")}`),
    `\nDetalhes no painel: ${admin}`,
  ].join("\n");

  const html = [
    `<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.5;color:#111;max-width:640px">`,
    `<h2 style="margin:0 0 4px">Funil da semana</h2><p style="margin:0 0 20px;color:#666">${escapeHtml(period)}</p>`,
    ...secs.map((s) =>
      "rows" in s
        ? `<h3 style="margin:24px 0 8px">${escapeHtml(s.title)}</h3><table cellpadding="6" style="border-collapse:collapse;width:100%">${s.rows
            .map(([k, v]) => `<tr style="border-bottom:1px solid #eee"><td style="color:#444">${escapeHtml(k)}</td><td style="text-align:right"><strong>${escapeHtml(v)}</strong></td></tr>`)
            .join("")}</table>`
        : `<h3 style="margin:24px 0 8px">${escapeHtml(s.title)}</h3><ul style="padding-left:20px">${s.items.map((i) => `<li style="margin:6px 0">${escapeHtml(i)}</li>`).join("")}</ul>`,
    ),
    `<p style="margin-top:28px"><a href="${admin}" style="color:#4A50D9">Abrir o painel</a></p>`,
    `</div>`,
  ].join("");

  return { subject, text, html };
}

const FROM = () => process.env.REPORT_FROM_EMAIL?.trim() || process.env.FEEDBACK_FROM_EMAIL?.trim() || "Publishub Feedback <feedback@getpublishub.com>";

export async function sendFunnelReport(report: FunnelReport, now = new Date()): Promise<boolean> {
  const { subject, text, html } = renderFunnelReport(report, now);
  const to = process.env.REPORT_TO_EMAIL?.trim() || ownerEmail();
  return sendEmail({ from: FROM(), to, subject, text, html });
}
