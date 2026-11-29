import { foundingSpots } from "@/lib/server/founding";

export const runtime = "nodejs";

/**
 * GET → { limit, taken, left } : quantas vagas de Founding Customer ainda existem, para a página mostrar.
 * Só a contagem, nada que identifique alguém. { limit, taken: null, left: null } quando o banco não responde.
 */
export async function GET() {
  const spots = await foundingSpots();
  const body = spots ?? { limit: null, taken: null, left: null };
  return Response.json(body, { headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
