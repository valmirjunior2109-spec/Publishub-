import { cronAuthorized } from "@/lib/server/cron";
import { errorJson, json } from "@/lib/server/request";

export const runtime = "nodejs";
export const maxDuration = 30;

/** O repositório da automação de posts e o fluxo que publica (publishub-social → .github/workflows/publish.yml). */
const SOCIAL_REPO = process.env.SOCIAL_REPO || "valmirjunior2109-spec/publishub-social";
const WORKFLOW = "publish.yml";

/**
 * GET (agendamento da Vercel, vercel.json → crons) → { dispatched }.
 * O agendador do próprio GitHub atrasa e pula execuções (em 7/12 um Reels das 14h saiu 01h23 do dia seguinte).
 * O da Vercel é pontual, então ele dá o disparo do fluxo de publicação no horário dos posts. O fluxo continua
 * idempotente (state/published.json): disparar a mais não duplica nada, e os horários do GitHub ficam como reserva.
 *
 * Precisa de SOCIAL_DISPATCH_TOKEN: um token fine-grained do GitHub só com "Actions: Read and write" no
 * repositório publishub-social. Sem ele, responde 503 e não faz nada.
 */
export async function GET(request: Request) {
  if (!cronAuthorized(request)) return errorJson("Not allowed.", 401, "UNAUTHORIZED");
  const token = process.env.SOCIAL_DISPATCH_TOKEN;
  if (!token) {
    console.error("social publish cron: SOCIAL_DISPATCH_TOKEN is not set");
    return errorJson("Social publishing is not configured.", 503, "NOT_CONFIGURED");
  }
  try {
    const response = await fetch(`https://api.github.com/repos/${SOCIAL_REPO}/actions/workflows/${WORKFLOW}/dispatches`, {
      method: "POST",
      headers: {
        accept: "application/vnd.github+json",
        authorization: `Bearer ${token}`,
        "x-github-api-version": "2022-11-28",
        "content-type": "application/json",
        "user-agent": "publishub-cron",
      },
      body: JSON.stringify({ ref: "main" }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      console.error("social publish dispatch failed", response.status, (await response.text().catch(() => "")).slice(0, 300));
      return errorJson("Couldn't start the publishing workflow.", 502, "DISPATCH_FAILED");
    }
    return json({ dispatched: true });
  } catch (error) {
    console.error("social publish dispatch error", error);
    return errorJson("Couldn't start the publishing workflow.", 502, "DISPATCH_FAILED");
  }
}
