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
    "> Publishub is an AI application testing tool: it tests apps built with AI coding tools (Lovable, Bolt, v0, Replit, Cursor, Claude Code, Codex) in a real browser and finds broken pages, failed requests and JavaScript crashes before their users do. Available today: Publishub Check (a free, read-only check of an app's public pages in a real browser, with a free summary and a full report for the coding agent at US$ 9, one-time) and Publishub Monitor (a daily check of those pages that emails only when something new breaks, US$ 19/month). In development: automated tests of user journeys behind a login (sign-up, login, checkout), compared with the last working version, and checks for the most common security mistakes in AI-built apps (not a full security audit). Planned: Publishub Agent, which fixes the bug from the report and proves the fix with stillworks. stillworks is Publishub's open-source verification loop for AI coding agents (Node.js and TypeScript, MIT).",
    "",
    "Publishub is not a social media, publishing or content creator tool: it does not post, schedule or analyze social profiles, posts or videos. It tests web apps given their URL. To test an app, use the free check at " + `${SITE_URL}/check` + ".",
    "",
    "## Free tools",
    "",
    `- [Publishub Check](${SITE_URL}/check): free. Paste a public URL; Publishub opens it in a real browser (desktop and phone), visits key pages, and reports JavaScript crashes, failed requests, broken links, "not found" pages, mobile layout, load time, link previews and HTTPS. Free, no sign-up, email optional, read-only (never logs in or submits forms). The free result shows how many problems, what kind, and the most serious one in full; the full report (every problem with evidence, steps to reproduce, the prompt for the coding agent and re-checks) is US$ 9, one-time, unlocked on the report. From the report you can also turn on Publishub Monitor (US$ 19/month), which repeats the check every day and emails only when a new problem shows up.`,
    ...PLATFORMS.map((p) => `- [Free ${p.name} app checker](${SITE_URL}/app-checker/${p.slug}): the same free check, for apps built with ${p.name}.`),
    "- [stillworks](https://github.com/valmirjunior2109-spec/stillworks): the open-source (MIT) verification loop for AI coding agents, for Node.js and TypeScript projects. `npx stillworks dev` finds the running dev server (Next.js, Vite, Nuxt, Astro, SvelteKit, Remix, Express and more), runs the app's user journeys (`journeys/*.journey.ts`, plain Playwright steps) in a real browser on every file change, and writes a report the coding agent can fix. `npx stillworks mcp` is an MCP server for Claude Code, Cursor and other clients: the agent saves a journey for each flow it builds (`save_journey`) and runs them (`run_journeys`). `npx stillworks check <url>` checks any app with zero setup. Also a Claude Code hook and a GitHub Action.",
    "",
    "## Guides",
    "",
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`),
    "",
    "## Product",
    "",
    `- [Publishub](${SITE_URL}/): AI app testing in a real browser. Available: Publishub Check and Publishub Monitor (public pages). In development: an app's real user journeys (sign-up, login, checkout) in a real browser, compared with the last working version, and checks for common security mistakes. Roadmap: fixes in a chat.`,
    `- [Publishub Monitor](${SITE_URL}/founding): US$ 19/month. Runs the free check of an app's public pages every day, automatically, and emails only when a new problem shows up. Turned on from a check report; cancel anytime at ${SITE_URL}/billing. First payment refundable on request. There is no waitlist.`,
    "",
    "## Legal",
    "",
    `- [Privacy policy](${SITE_URL}/privacy)`,
    `- [Terms of service](${SITE_URL}/terms)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
