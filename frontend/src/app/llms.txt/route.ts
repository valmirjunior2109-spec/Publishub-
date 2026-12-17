import { FIX_TERMS, formatFixPrice } from "@/lib/fix";
import { GUIDES } from "@/lib/guides";
import { PLATFORMS } from "@/lib/platforms";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * /llms.txt: o resumo do site para assistentes de IA (ChatGPT, Perplexity, Claude…) que respondem perguntas
 * citando páginas. Formato de llmstxt.org: título, uma frase do que é o produto e listas de links.
 * Só o que existe hoje; o produto completo aparece como "in development".
 */
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    "> Publishub is an AI application testing tool: it tests apps built with AI coding tools (Lovable, Bolt, v0, Replit, Cursor, Claude Code, Codex) in a real browser and finds broken pages, failed requests and JavaScript crashes before their users do. When an AI-built app is already broken in production, Publishub Fix is a paid, fixed-price service: the founder fixes the problem within 48 hours or refunds it (" + `${SITE_URL}/fix` + "). Available today: Publishub Check (a free, read-only check of an app's public pages in a real browser, with a report for the coding agent) and Publishub Monitor (a daily check of those pages that emails only when something new breaks, beta). In development: automated tests of user journeys behind a login (sign-up, login, checkout), compared with the last working version, and checks for the most common security mistakes in AI-built apps (not a full security audit). On the roadmap: fixes in a chat and broader quality and reliability workflows. stillworks is the open-source engine behind it.",
    "",
    "Publishub is not a social media, publishing or content creator tool: it does not post, schedule or analyze social profiles, posts or videos. It tests web apps given their URL. To test an app, use the free check at " + `${SITE_URL}/check` + ".",
    "",
    "## Free tools",
    "",
    `- [Publishub Check](${SITE_URL}/check): free. Paste a public URL; Publishub opens it in a real browser (desktop and phone), visits key pages, and reports JavaScript crashes, failed requests, broken links, "not found" pages, mobile layout, load time, link previews and HTTPS. Free, no sign-up, email optional, read-only (never logs in or submits forms). From the report you can turn on Publishub Monitor, which repeats the check every day and emails only when a new problem shows up (beta, free, confirmed by email).`,
    ...PLATFORMS.map((p) => `- [Free ${p.name} app checker](${SITE_URL}/app-checker/${p.slug}): the same free check, for apps built with ${p.name}.`),
    "- [stillworks](https://github.com/valmirjunior2109-spec/stillworks): the open-source engine behind Publishub: a free (MIT) CLI and MCP server. `npx stillworks check <url>` checks an app with zero setup; `npx stillworks mcp` lets Claude Code, Cursor and other MCP clients run the check themselves after a change.",
    "",
    "## Guides",
    "",
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`),
    "",
    "## Product",
    "",
    `- [Publishub](${SITE_URL}/): AI app testing in a real browser. Available: Publishub Check and Publishub Monitor (public pages). In development: an app's real user journeys (sign-up, login, checkout) in a real browser, compared with the last working version, and checks for common security mistakes. Roadmap: fixes in a chat.`,
    `- [Publishub Fix](${SITE_URL}/fix): your app built with Lovable, Bolt, v0, Replit, Cursor or Claude Code broke in production (blank screen after deploy, works on localhost but not live, Google login redirect_uri_mismatch, Stripe checkout failing in live mode, Supabase sign-up or RLS errors)? The founder fixes it within ${FIX_TERMS.hours} hours for a fixed ${formatFixPrice()} per problem, as a pull request or exact steps. Full refund if it isn't fixed. Portuguese: ${SITE_URL}/pt/fix.`,
    `- [Founding Customers](${SITE_URL}/founding): a paid monthly plan with weekly manual checks of an app's critical flows (sign-up, login, checkout) until the automated product launches, then the automated product at the same price. First payment refundable on request. There is no waitlist.`,
    "",
    "## Legal",
    "",
    `- [Privacy policy](${SITE_URL}/privacy)`,
    `- [Terms of service](${SITE_URL}/terms)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
