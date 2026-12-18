import Link from "next/link";
import type { FaqItem } from "@/components/FaqList";
import { CHECK_LIMIT_PER_HOUR } from "@/lib/check/types";
import {
  FOUNDING_PERKS_LAUNCH,
  FOUNDING_PERKS_LAUNCH_PT,
  FOUNDING_PERKS_NOW,
  FOUNDING_PERKS_NOW_PT,
  FOUNDING_PRICE_WHY,
  FOUNDING_PRICE_WHY_PT,
  FOUNDING_PRICE_WHY_TITLE,
  FOUNDING_PRICE_WHY_TITLE_PT,
  FOUNDING_TERMS,
  STILLWORKS_URL,
} from "@/lib/founding";
import type { Locale } from "@/lib/i18n";

/**
 * Os textos da home nos dois idiomas. A estrutura (seções, ícones, componentes) fica em components/home/HomePage.tsx;
 * aqui só o que se lê.
 *
 * Posicionamento (2026-12-17, docs/marca/posicionamento.md): o stillworks vem na frente, como o loop de verificação open
 * source para agentes de IA (Node.js/TypeScript). O Publishub Cloud (teste grátis, relatório de US$ 9 e Monitor de
 * US$ 19/mês, automáticos) é a versão sem terminal para o app publicado; o Publishub Agent é planejado.
 *
 * Regra de honestidade: "disponível" só o que roda hoje neste repositório:
 *   - o teste grátis das páginas públicas (lib/check/run.ts), com o relatório para o agente e o "testar de novo";
 *   - o teste de cadastro (lib/check/signup.ts, beta), só depois da meta tag de verificação (lib/server/signup-verify.ts);
 *   - o Monitor diário das páginas públicas (lib/server/monitors.ts), pago;
 *   - o stillworks (CLI e servidor MCP, open source).
 * O pago é o Publishub Monitor (US$ 19/mês, automático, sem trabalho manual): o monitor diário das páginas públicas.
 * Login e checkout automáticos, monitoramento contínuo de jornadas e a checagem de falhas comuns de segurança estão
 * em desenvolvimento. Integração com GitHub/repositório e correções sugeridas são planejadas.
 * Nada de depoimento, número de clientes, estatística ou certificação. A tela do hero é uma ilustração e diz isso.
 */

const R = FOUNDING_TERMS.refundDays;

const en = {
  meta: {
    title: "Your AI-built app just broke. Find out why.",
    description:
      "Publishub tests your app in a real browser, finds broken pages, JavaScript errors and failed requests, and gives you the evidence to fix them, ready for your coding agent. Free check, no sign-up.",
    keywords: [
      "stillworks",
      "verification loop for AI coding agents",
      "test AI-built app",
      "Claude Code testing",
      "MCP server testing",
      "Playwright user journeys",
      "Node.js",
      "TypeScript",
      "website monitoring for AI-built apps",
      "Cursor",
      "Lovable",
      "v0",
    ],
  },
  hero: {
    tag: "For apps built with Lovable, Bolt, v0, Cursor and Claude Code",
    h1: "Your AI-built app just broke. Find out why.",
    // o trecho do h1 que ganha o marca-texto amarelo
    h1Mark: "Find out why.",
    sub: "Publishub tests your application in a real browser, detects broken pages and browser errors, and gives you actionable evidence to fix problems faster.",
    description: "",
    commandLabel: "While you build · stillworks, free and open source",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy it from the box",
    github: "Star stillworks on GitHub",
    noTerminal: "Paste your app's URL. The result takes about a minute.",
    ctaPrimary: "Test your app for free",
    planLead: "Want it watched every day, without testing first?",
    planLink: "Founding plan, US$ 19/month",
    previewCaption: "What the check gives you. Illustration: the app and its results are a made-up example.",
    ctaSecondary: "See how it works",
    liveLead: "App already live?",
    liveText: "Publishub Monitor checks it every day and emails you when something new breaks.",
    liveLink: "See the Monitor",
    builtFor: "Built for people who build with",
  },
  // a tela do hero: uma ilustração do `stillworks dev` (não é um resultado real)
  console: {
    label: "Illustration of stillworks dev catching a bug an agent introduced",
    caption: "Illustration. The app and its results are a made-up example.",
    window: "terminal · stillworks dev",
    lines: [
      { kind: "found", text: "● http://localhost:3000 · Next.js" },
      { kind: "pass", text: "✓ all 3 journeys passed · 2.4s" },
      { kind: "muted", text: "watching for changes" },
      { kind: "agent", text: "Claude Code edited app/api/signup/route.ts" },
      { kind: "fail", text: "✗ 1 of 3 journeys failed · 10.6s" },
      { kind: "detail", text: 'signup  failed at step 4/4: "See the welcome screen"' },
      { kind: "detail", text: "POST /api/signup → 500" },
      { kind: "report", text: "for your agent: verify-report/REPORT.md" },
      { kind: "agent", text: "Claude Code read the report and fixed the route" },
      { kind: "pass", text: "✓ all 3 journeys passed · 2.3s" },
    ] as { kind: "found" | "pass" | "muted" | "agent" | "fail" | "detail" | "report"; text: string }[],
  },
  // a tela do Monitor, na seção do Cloud: uma ilustração (não é um resultado real)
  monitor: {
    label: "Illustration of the Publishub Monitor checking an app",
    caption: "Product illustration. The app and its results are a made-up example.",
    window: "Publishub · Monitor",
    project: "App",
    host: "acme-app.vercel.app",
    connected: "Monitored daily",
    agentTitle: "Today's check",
    agentState: "Running",
    log: [
      "Opened the app in Chromium (desktop and phone)",
      "Visited 6 public pages and followed internal links",
      "Compared with yesterday's check",
      "Writing the alert…",
    ],
    progressTitle: "Daily check",
    progressStep: "Comparing with yesterday · 6 of 6 pages",
    issuesTitle: "New since yesterday",
    issues: [
      { level: "critical", text: "/pricing returns 500 after the last deploy" },
      { level: "warning", text: "TypeError on /dashboard: plan is undefined" },
    ] as { level: "critical" | "warning"; text: string }[],
    reportTitle: "Email",
    reportText: "2 new problems, with the failing request, screenshots and a prompt for your coding agent",
    reportAction: "Copy for Claude Code",
  },
  problem: {
    eyebrow: "The problem",
    title: "The build passed. The app is still broken.",
    items: [
      {
        title: "Your agent says it's done",
        text: "Cursor, Claude Code or Lovable finish the task and the code compiles. Nobody opened the app to see if the page actually works.",
      },
      {
        title: "It breaks after the deploy",
        text: "A missing environment variable, a 404 on a linked page, a request that returns 401 in production. It worked on your machine.",
      },
      {
        title: "Your users find it first",
        text: "Most of these errors only show up in the browser console. Your visitor sees a blank screen and leaves without telling you.",
      },
    ],
  },
  ecosystem: {
    eyebrow: "While you build, and after you ship",
    title: "stillworks on your machine. Publishub Cloud on your live app.",
    sub: "Same browser checks, same report written for your agent. stillworks is free and open source; Publishub Cloud needs no terminal.",
    cards: [
      {
        name: "stillworks",
        status: "Open source · available",
        text: "The loop on your machine: finds your dev server, runs your journeys on every change, and your agent writes new ones through MCP. CLI, Claude Code hook, MCP server and GitHub Action. MIT.",
        cta: "Get it on GitHub",
      },
      {
        name: "Publishub Cloud",
        status: "Available for public pages",
        text: "The same engine on your deployed app, with no terminal: a free summary in a minute, the full report for US$ 9, and the Monitor, which checks every day and emails you when something new breaks (US$ 19/month).",
        cta: "Check my app free",
      },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "From your URL to the fix, in four steps.",
    sub: "No SDK, no install and no access to your code. Publishub opens the app you deployed the way a visitor uses it.",
    steps: [
      {
        title: "Paste your URL",
        text: "Any public web app: Vercel, Netlify, Lovable, Replit or anywhere else. No sign-up needed.",
      },
      {
        title: "A real browser opens it",
        text: "Publishub opens your app in Chromium on desktop and on a phone-sized screen, visits your key pages and follows internal links, recording every crash and failed request.",
      },
      {
        title: "You see the result right away",
        text: "Free: how many problems, what kind, and the most serious one in full. For US$ 9, the full report: every problem with the failing request, the error and steps to reproduce, ready to paste into Claude Code or Cursor, plus re-checks.",
      },
      {
        title: "Fix it with your agent",
        text: "Paste the prompt from the full report into Claude Code, Cursor or Lovable, then run the check again to confirm the fix.",
      },
    ],
    today: "Covers public pages, read-only. Login and checkout journeys are on the roadmap.",
  },
  privacy: {
    eyebrow: "Privacy-first",
    title: "Your code. Your data. Your control.",
    sub: "Publishub tests the app you deploy, not your source code. Here is exactly what it can do, and what it keeps.",
    items: [
      {
        title: "Customer-controlled access",
        text: "Publishub never asks for your repository, your code or your keys. It tests the URL you give it. Tests that submit forms only run after you add a verification meta tag to your site, and stop running when you remove it.",
      },
      {
        title: "Least privilege",
        text: "The free check is read-only: it never logs in, never submits forms and skips links like “log out” or “delete”. The sign-up test only presses your sign-up form's submit button, never solves a CAPTCHA and never uses social login.",
      },
      {
        title: "Isolated execution",
        text: "Every test runs in its own fresh browser that's closed when the test ends, so no cookies or sessions carry over between tests. Local addresses and private networks are blocked.",
      },
      {
        title: "What's processed, where, and what's kept",
        text: "We process the pages we open, the errors and failed requests we see, and screenshots. Tests run on Vercel; check reports are stored in Supabase, with keys, tokens and emails redacted from the evidence, and you can delete a report and its screenshots anytime. Sign-up test results go back to your browser and aren't saved. We store a one-way hash of your IP, never the IP itself.",
      },
    ],
    link: "Read the privacy policy",
  },
  roadmap: {
    eyebrow: "Roadmap",
    title: "Where Publishub is going.",
    sub: "What you can use today, and the path ahead, labeled honestly, with no dates yet.",
    stages: [
      {
        name: "Publishub Check",
        status: "Available now",
        text: "A free real-browser check of your public pages, on desktop and phone. The full report adds every problem with evidence, steps to reproduce and the prompt for your coding agent.",
      },
      {
        name: "Publishub Monitor",
        status: "In the founding plan",
        text: "The same check every day on your live app, with an email only when something new breaks. Available today for founding plan subscribers.",
      },
      {
        name: "Publishub Cloud",
        status: "In development",
        text: "Sign-up, login and checkout journeys tested in the cloud, each run compared with the last version that worked, plus checks for the most common security mistakes in AI-built apps.",
      },
      {
        name: "Publishub Workbench",
        status: "Planned",
        text: "One workspace for all your apps: every check, report and journey, the history of what broke and when, and your team in the same place.",
      },
      {
        name: "Publishub Agent",
        status: "Planned",
        text: "Takes the report, fixes the bug in your repository and proves the fix in a real browser before you review it. Nothing is applied without you.",
      },
    ],
    engine: "Underneath it all is stillworks, our open-source verification engine (MIT), which already runs on developers' machines with Claude Code and Cursor.",
    engineLink: "stillworks on GitHub",
    lockTitle: "Want it all at today's price?",
    lockText: "The founding plan is US$ 19/month: daily monitoring now, and Cloud journeys at the same price when they launch.",
    lockCta: "See the founding plan",
  },
  plans: {
    eyebrow: "Pricing",
    title: "Test free. Pay for one report, or lock the founding price.",
    sub: "Fully automatic, paid through Stripe. The free check shows what's wrong; the full report shows how to fix it; the founding plan watches your app every day and locks your price for what's next.",
    free: {
      name: "Free",
      price: "$0",
      tagline: "A check of your public pages, when you ask",
      items: [
        "Real-browser check of your public pages, on desktop and phone",
        "A summary: how many problems, what kind, and the most serious one in full",
        "Share or delete any report",
        `Up to ${CHECK_LIMIT_PER_HOUR} checks per hour`,
      ],
      note: "No sign-up needed to run a check.",
      cta: "Run a free check",
      paidTitle: "Full report · US$ 9, one-time",
      paidText: "Every problem with evidence and steps to reproduce, the prompt for your coding agent, every page we opened, and re-checks to confirm your fixes. Unlocked right on the report, refundable on request within 14 days.",
    },
    founding: {
      name: "Founding plan",
      badge: "Pay now · price locked",
      tagline: "For apps that already have users. Daily monitoring today, and the roadmap at the same price as it launches.",
      first: `No test needed to subscribe. After paying, run the free check with the same email and turn on daily monitoring from the report. Your first payment is refundable on request within ${R} days.`,
      perksTitle: "If you subscribe, from day one:",
      whyTitle: FOUNDING_PRICE_WHY_TITLE,
      why: [...FOUNDING_PRICE_WHY] as string[],
      perks: [...FOUNDING_PERKS_NOW] as string[],
      launchTitle: "Included at the same price when they launch (in development, no date yet):",
      launchPerks: [...FOUNDING_PERKS_LAUNCH] as string[],
      billingA: "Charged",
      billingB: ` from the day you subscribe. Cancel yourself anytime at /billing; your first payment is refundable on request within ${R} days.`,
      cta: "Subscribe to the founding plan",
      details: "Everything in the founding plan",
      secure: "Secure payments by Stripe. Cancel yourself anytime at",
      terms: "Full terms",
    },
  },
  faqTitle: "Questions",
  faq: [
    {
      q: "What is Publishub?",
      a: "A way to know your AI-built app broke before your users do. It opens your deployed app in a real browser and reports crashes, failed requests and broken pages with the evidence: for free, with a paid full report that your coding agent can act on. It's built for apps made with Claude Code, Cursor, Lovable, Replit, Bolt and v0. It isn't a social media or publishing tool.",
    },
    {
      q: "Which integrations does Publishub have?",
      a: (
        <>
          Today Publishub works from your app&apos;s URL, so it works with any stack and any host. Reports are written to paste into Claude Code, Cursor or any coding agent. If you want it inside your agent or CI,{" "}
          <a href={STILLWORKS_URL}>stillworks</a> (the open-source engine) runs as an MCP server and a CLI. Repository and GitHub integration is planned, not available yet.
        </>
      ),
    },
    {
      q: "Does Publishub need access to my code or repository?",
      a: "No. Publishub tests the deployed app through its URL, the way a visitor would. It never reads your source code, and there's no repository connection today.",
    },
    {
      q: "What permissions does Publishub need?",
      a: "None for the free check: it only opens public pages and never logs in or submits forms. The sign-up test submits a real form, so it only runs after you add a publishub-verification meta tag to your home page, which proves the site is yours. Remove the tag and it stops working on your site.",
    },
    {
      q: "Do I need to give Publishub tokens, passwords or API keys?",
      a: "No. Publishub never asks for your API keys, tokens or passwords. The sign-up test creates its own test account with a @getpublishub.com email that it shows in the report, so you can delete it later. Keys, tokens and emails found in the evidence are redacted from reports.",
    },
    {
      q: "What happens to my data?",
      a: (
        <>
          Check reports (the pages opened, errors, failed requests and screenshots) are stored so you can share them and run them again. Anyone with a report&apos;s link can view it, it isn&apos;t indexed, and you can delete it with
          its screenshots from the browser you used. Sign-up test results aren&apos;t saved. Details are in the <Link href="/privacy">privacy policy</Link>.
        </>
      ),
    },
    {
      q: "Which apps are supported?",
      a: "Any public web app you own or are allowed to test, on Vercel, Netlify, Replit, Lovable or anywhere else. Local addresses (localhost) and private networks can't be tested from the website; use stillworks for those.",
    },
    {
      q: "Does it test login or checkout?",
      a: "Not yet: login and checkout journeys are on the roadmap. Today the check covers public pages.",
    },
    {
      q: "Does Publishub fix bugs for me?",
      a: "Not today. It finds and explains issues, and the report is written so your coding agent can fix them. Suggested fixes that you review before applying are planned.",
    },
    {
      q: "Does Publishub check security?",
      a: "Not today. Checks for the most common security mistakes in AI-built apps (like keys exposed in the browser) are in development. Even then, it won't be a full security audit.",
    },
    {
      q: "What does it cost?",
      a: `The check is free and shows a summary: how many problems, what kind, and the most serious one in full. The full report, with every problem, the evidence, the agent prompt and re-checks, is US$ 9, one-time. The founding plan is US$ 19/month: daily monitoring of your public pages today, and Cloud journeys at the same price when they launch; you can subscribe without testing first and cancel yourself anytime at /billing. Payments are refundable on request within ${R} days.`,
    },
  ] as FaqItem[],
  final: {
    title: "Find out what's broken before your users do.",
    text: "Paste your app's URL. In about a minute you'll know whether your public pages load, your requests succeed and your links work. Free, no sign-up, read-only.",
    submit: "Subscribe to the founding plan",
    terms: ` from the day you subscribe. Cancel yourself anytime; your first payment is refundable on request within ${R} days.`,
    checkTitle: "Ready to pay now?",
    checkText: "The founding plan checks your public pages every day, emails you only when something new breaks, and locks your price for what's next.",
    signupLead: "Want your sign-up tested too?",
    signupLink: "Run the sign-up test",
  },
};

export type HomeCopy = typeof en;

const pt: HomeCopy = {
  meta: {
    title: "Seu app feito com IA quebrou. Descubra por quê.",
    description:
      "A Publishub testa seu app num navegador real, encontra páginas quebradas, erros de JavaScript e requisições com falha, e te dá a evidência para corrigir, pronta para o seu agente de IA. Teste grátis, sem cadastro.",
    keywords: [
      "stillworks",
      "loop de verificação para agentes de IA",
      "testar app feito com IA",
      "testes com Claude Code",
      "servidor MCP de testes",
      "jornadas com Playwright",
      "Node.js",
      "TypeScript",
      "monitorar site feito com IA",
      "Cursor",
      "Lovable",
      "v0",
    ],
  },
  hero: {
    tag: "Para apps feitos com Lovable, Bolt, v0, Cursor e Claude Code",
    h1: "Seu app feito com IA quebrou. Descubra por quê.",
    h1Mark: "Descubra por quê.",
    sub: "A Publishub testa seu app num navegador real, encontra páginas quebradas e erros no navegador, e te dá a evidência para corrigir mais rápido.",
    description: "",
    commandLabel: "Enquanto você constrói · stillworks, grátis e open source",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "Copie da caixa",
    github: "Dar estrela no stillworks no GitHub",
    noTerminal: "Cole a URL do seu app. O resultado sai em cerca de um minuto.",
    ctaPrimary: "Testar meu app grátis",
    planLead: "Quer o app vigiado todo dia, sem testar antes?",
    planLink: "Plano Fundador, US$ 19/mês",
    previewCaption: "O que o teste te entrega. Ilustração: o app e os resultados são um exemplo inventado.",
    ctaSecondary: "Veja como funciona",
    liveLead: "App já no ar?",
    liveText: "O Publishub Monitor verifica todo dia e te avisa por e-mail quando algo novo quebra.",
    liveLink: "Conhecer o Monitor",
    builtFor: "Feito para quem constrói com",
  },
  console: {
    label: "Ilustração do stillworks dev pegando um bug que o agente criou",
    caption: "Ilustração. O app e os resultados são um exemplo inventado.",
    window: "terminal · stillworks dev",
    lines: [
      { kind: "found", text: "● http://localhost:3000 · Next.js" },
      { kind: "pass", text: "✓ all 3 journeys passed · 2.4s" },
      { kind: "muted", text: "watching for changes" },
      { kind: "agent", text: "O Claude Code editou app/api/signup/route.ts" },
      { kind: "fail", text: "✗ 1 of 3 journeys failed · 10.6s" },
      { kind: "detail", text: 'signup  failed at step 4/4: "See the welcome screen"' },
      { kind: "detail", text: "POST /api/signup → 500" },
      { kind: "report", text: "for your agent: verify-report/REPORT.md" },
      { kind: "agent", text: "O Claude Code leu o relatório e corrigiu a rota" },
      { kind: "pass", text: "✓ all 3 journeys passed · 2.3s" },
    ],
  },
  monitor: {
    label: "Ilustração do Publishub Monitor verificando um app",
    caption: "Ilustração do produto. O app e os resultados são um exemplo inventado.",
    window: "Publishub · Monitor",
    project: "App",
    host: "acme-app.vercel.app",
    connected: "Monitorado todo dia",
    agentTitle: "Verificação de hoje",
    agentState: "Rodando",
    log: [
      "Abriu o app no Chromium (computador e celular)",
      "Visitou 6 páginas públicas e seguiu os links internos",
      "Comparou com a verificação de ontem",
      "Escrevendo o alerta…",
    ],
    progressTitle: "Verificação diária",
    progressStep: "Comparando com ontem · 6 de 6 páginas",
    issuesTitle: "Novos desde ontem",
    issues: [
      { level: "critical", text: "/pricing responde 500 depois do último deploy" },
      { level: "warning", text: "TypeError em /dashboard: plan is undefined" },
    ],
    reportTitle: "E-mail",
    reportText: "2 problemas novos, com a requisição que falhou, prints e um prompt para o seu agente de código",
    reportAction: "Copiar para o Claude Code",
  },
  problem: {
    eyebrow: "O problema",
    title: "O build passou. O app continua quebrado.",
    items: [
      {
        title: "O agente diz que terminou",
        text: "O Cursor, o Claude Code ou o Lovable terminam a tarefa e o código compila. Ninguém abriu o app para ver se a página funciona de verdade.",
      },
      {
        title: "Quebra depois do deploy",
        text: "Uma variável de ambiente que faltou, um 404 numa página com link, uma requisição que dá 401 em produção. Na sua máquina funcionava.",
      },
      {
        title: "Seu usuário descobre primeiro",
        text: "A maioria desses erros só aparece no console do navegador. Quem visita vê uma tela em branco e vai embora sem te avisar.",
      },
    ],
  },
  ecosystem: {
    eyebrow: "Enquanto você constrói, e depois do deploy",
    title: "O stillworks na sua máquina. O Publishub Cloud no seu app no ar.",
    sub: "Os mesmos testes no navegador, o mesmo relatório escrito para o seu agente. O stillworks é grátis e open source; o Publishub Cloud não precisa de terminal.",
    cards: [
      {
        name: "stillworks",
        status: "Open source · disponível",
        text: "O loop na sua máquina: encontra seu servidor de desenvolvimento, roda suas jornadas a cada mudança, e seu agente escreve novas pelo MCP. CLI, hook do Claude Code, servidor MCP e GitHub Action. Licença MIT.",
        cta: "Ver no GitHub",
      },
      {
        name: "Publishub Cloud",
        status: "Disponível para páginas públicas",
        text: "O mesmo motor no seu app publicado, sem terminal: resumo grátis em um minuto, relatório completo por R$ 49 e o Monitor, que verifica todo dia e te avisa por e-mail quando algo novo quebra (US$ 19/mês).",
        cta: "Testar meu app grátis",
      },
    ],
  },
  how: {
    eyebrow: "Como funciona",
    title: "Da sua URL à correção, em quatro passos.",
    sub: "Sem SDK, sem instalar nada e sem acesso ao seu código. A Publishub abre o app publicado do jeito que um visitante usa.",
    steps: [
      {
        title: "Cole sua URL",
        text: "Qualquer app web público: Vercel, Netlify, Lovable, Replit ou qualquer lugar. Não precisa de cadastro.",
      },
      {
        title: "Um navegador real abre o app",
        text: "A Publishub abre seu app no Chromium, no computador e numa tela de celular, visita as páginas principais e segue os links internos, registrando cada erro e requisição com falha.",
      },
      {
        title: "Você vê o resultado na hora",
        text: "Grátis: quantos problemas, de que tipo e o mais grave inteiro. Por R$ 49, o relatório completo: todos os problemas com a requisição que falhou, o erro e os passos para reproduzir, prontos para colar no Claude Code ou no Cursor, e o reteste.",
      },
      {
        title: "Corrija com o seu agente",
        text: "Cole o prompt do relatório completo no Claude Code, no Cursor ou no Lovable, e rode o teste de novo para confirmar a correção.",
      },
    ],
    today: "Cobre as páginas públicas, só leitura. Jornadas de login e checkout estão no roadmap.",
  },
  privacy: {
    eyebrow: "Privacidade em primeiro lugar",
    title: "Seu código. Seus dados. Seu controle.",
    sub: "A Publishub testa o app que você publica, não o seu código-fonte. Aqui está exatamente o que ela pode fazer, e o que ela guarda.",
    items: [
      {
        title: "Acesso controlado por você",
        text: "A Publishub nunca pede seu repositório, seu código nem suas chaves. Ela testa a URL que você dá. Testes que enviam formulários só rodam depois que você coloca uma meta tag de verificação no seu site, e param quando você a remove.",
      },
      {
        title: "O mínimo de permissão",
        text: "O teste grátis é só leitura: nunca faz login, nunca envia formulários e pula links como “sair” ou “apagar”. O teste de cadastro só aperta o botão de envio do formulário de cadastro, nunca resolve CAPTCHA e nunca usa login social.",
      },
      {
        title: "Execução isolada",
        text: "Cada teste roda num navegador novo, que é fechado quando o teste termina: nenhum cookie ou sessão passa de um teste para outro. Endereços locais e redes privadas são bloqueados.",
      },
      {
        title: "O que é processado, onde, e o que fica guardado",
        text: "Processamos as páginas que abrimos, os erros e requisições com falha que vemos, e prints. Os testes rodam na Vercel; os relatórios ficam no Supabase, com chaves, tokens e e-mails removidos da evidência, e você pode apagar um relatório e seus prints quando quiser. O resultado do teste de cadastro volta para o seu navegador e não é salvo. Guardamos um hash do seu IP, nunca o IP.",
      },
    ],
    link: "Ler a política de privacidade (em inglês)",
  },
  roadmap: {
    eyebrow: "Roadmap",
    title: "Para onde a Publishub vai.",
    sub: "O que você usa hoje, e o caminho à frente, marcado com honestidade e ainda sem datas.",
    stages: [
      {
        name: "Publishub Check",
        status: "Disponível agora",
        text: "Um teste grátis das suas páginas públicas num navegador real, no computador e no celular. O relatório completo traz todos os problemas com evidência, passos para reproduzir e o prompt para o seu agente de IA.",
      },
      {
        name: "Publishub Monitor",
        status: "No Plano Fundador",
        text: "O mesmo teste todo dia no seu app no ar, com e-mail só quando algo novo quebra. Disponível hoje para quem assina o Plano Fundador.",
      },
      {
        name: "Publishub Cloud",
        status: "Em desenvolvimento",
        text: "Jornadas de cadastro, login e checkout testadas na nuvem, cada execução comparada com a última versão que funcionava, e a checagem dos erros de segurança mais comuns em apps feitos com IA.",
      },
      {
        name: "Publishub Workbench",
        status: "Planejado",
        text: "Um espaço de trabalho para todos os seus apps: cada teste, relatório e jornada, o histórico do que quebrou e quando, e seu time no mesmo lugar.",
      },
      {
        name: "Publishub Agent",
        status: "Planejado",
        text: "Pega o relatório, corrige o bug no seu repositório e prova a correção num navegador real antes de você revisar. Nada é aplicado sem você.",
      },
    ],
    engine: "Por baixo de tudo está o stillworks, nosso motor de verificação open source (MIT), que já roda na máquina de devs com Claude Code e Cursor.",
    engineLink: "stillworks no GitHub",
    lockTitle: "Quer tudo pelo preço de hoje?",
    lockText: "O Plano Fundador custa US$ 19/mês: monitoramento diário agora, e as jornadas do Cloud no mesmo preço quando lançarem.",
    lockCta: "Ver o Plano Fundador",
  },
  plans: {
    eyebrow: "Preços",
    title: "Teste grátis. Pague um relatório, ou trave o preço de fundador.",
    sub: "Tudo automático, pago pelo Stripe. O teste grátis mostra o que está errado; o relatório completo mostra como corrigir; o Plano Fundador vigia seu app todo dia e trava seu preço para o que vem.",
    free: {
      name: "Grátis",
      price: "US$ 0",
      tagline: "Um teste das suas páginas públicas, quando você pede",
      items: [
        "Teste das páginas públicas num navegador real, no desktop e no celular",
        "Um resumo: quantos problemas, de que tipo e o mais grave inteiro",
        "Compartilhe ou apague qualquer relatório",
        `Até ${CHECK_LIMIT_PER_HOUR} testes por hora`,
      ],
      note: "Não precisa de cadastro para testar.",
      cta: "Fazer um teste grátis",
      paidTitle: "Relatório completo · R$ 49, pagamento único",
      paidText: "Todos os problemas com evidência e passos para reproduzir, o prompt para o seu agente de IA, todas as páginas que abrimos e o reteste para confirmar as correções. Desbloqueia no próprio relatório, reembolsável a pedido em até 14 dias.",
    },
    founding: {
      name: "Plano Fundador",
      badge: "Pague agora · preço travado",
      tagline: "Para apps que já têm usuários. Monitoramento diário hoje, e o roadmap no mesmo preço conforme for lançando.",
      first: `Não precisa testar antes de assinar. Depois de pagar, faça o teste grátis com o mesmo e-mail e ligue o monitor diário no relatório. A primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
      perksTitle: "Se você assinar, desde o primeiro dia:",
      whyTitle: FOUNDING_PRICE_WHY_TITLE_PT,
      why: [...FOUNDING_PRICE_WHY_PT] as string[],
      perks: [...FOUNDING_PERKS_NOW_PT] as string[],
      launchTitle: "Incluído no mesmo preço quando lançar (em desenvolvimento, sem data):",
      launchPerks: [...FOUNDING_PERKS_LAUNCH_PT] as string[],
      billingA: "Cobrado",
      billingB: ` a partir do dia em que você assina. Cancele sozinho quando quiser em /pt/billing; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
      cta: "Assinar o Plano Fundador",
      details: "Tudo sobre o Plano Fundador",
      secure: "Pagamento seguro pelo Stripe. Cancele sozinho quando quiser em",
      terms: "Termos completos (em inglês)",
    },
  },
  faqTitle: "Dúvidas",
  faq: [
    {
      q: "O que é a Publishub?",
      a: "Um jeito de saber que seu app feito com IA quebrou antes dos seus usuários. Ela abre seu app publicado num navegador real e mostra erros, requisições com falha e páginas quebradas, com a evidência: de graça, com um relatório completo pago que seu agente de IA consegue usar. É feita para apps criados com Claude Code, Cursor, Lovable, Replit, Bolt e v0. Não é uma ferramenta de redes sociais nem de publicação.",
    },
    {
      q: "Quais integrações a Publishub tem?",
      a: (
        <>
          Hoje a Publishub funciona a partir da URL do seu app, então serve para qualquer stack e qualquer hospedagem. Os relatórios são feitos para colar no Claude Code, no Cursor ou em outro agente. Se você quer o teste
          dentro do seu agente ou do CI, o <a href={STILLWORKS_URL}>stillworks</a> (o motor open source) roda como servidor MCP e CLI. A integração com repositório e GitHub é planejada, ainda não está disponível.
        </>
      ),
    },
    {
      q: "A Publishub precisa de acesso ao meu código ou repositório?",
      a: "Não. A Publishub testa o app publicado pela URL, como um visitante faria. Ela nunca lê seu código-fonte, e hoje não existe conexão com repositório.",
    },
    {
      q: "Quais permissões a Publishub precisa?",
      a: "Nenhuma para o teste grátis: ele só abre páginas públicas e nunca faz login nem envia formulários. O teste de cadastro envia um formulário de verdade, então só roda depois que você coloca a meta tag publishub-verification na sua página inicial, provando que o site é seu. Tire a tag e ele para de funcionar no seu site.",
    },
    {
      q: "Preciso dar tokens, senhas ou chaves de API para a Publishub?",
      a: "Não. A Publishub nunca pede suas chaves de API, tokens ou senhas. O teste de cadastro cria a própria conta de teste, com um e-mail @getpublishub.com que aparece no relatório, para você apagar depois. Chaves, tokens e e-mails que aparecem na evidência são removidos dos relatórios.",
    },
    {
      q: "O que acontece com os meus dados?",
      a: (
        <>
          Os relatórios do teste (as páginas abertas, erros, requisições com falha e prints) ficam guardados para você compartilhar e rodar de novo. Quem tem o link do relatório consegue ver, ele não é indexado, e você pode
          apagá-lo com os prints no navegador que usou. O resultado do teste de cadastro não é salvo. Os detalhes estão na <Link href="/privacy">política de privacidade</Link> (em inglês).
        </>
      ),
    },
    {
      q: "Quais apps são suportados?",
      a: "Qualquer app web público que seja seu ou que você tenha permissão para testar, na Vercel, Netlify, Replit, Lovable ou em qualquer lugar. Endereços locais (localhost) e redes privadas não podem ser testados pelo site; use o stillworks para isso.",
    },
    {
      q: "Ele testa login ou checkout?",
      a: "Ainda não: as jornadas de login e checkout estão no roadmap. Hoje o teste cobre as páginas públicas.",
    },
    {
      q: "A Publishub corrige os bugs para mim?",
      a: "Hoje não. Ela encontra e explica os problemas, e o relatório é escrito para o seu agente de código corrigir. Correções sugeridas, que você revisa antes de aplicar, são planejadas.",
    },
    {
      q: "A Publishub verifica segurança?",
      a: "Hoje não. A verificação das falhas de segurança mais comuns em apps feitos com IA (como chaves expostas no navegador) está em desenvolvimento. Mesmo assim, não vai ser uma auditoria completa de segurança.",
    },
    {
      q: "Quanto custa?",
      a: `O teste é grátis e mostra um resumo: quantos problemas, de que tipo e o mais grave inteiro. O relatório completo, com todos os problemas, a evidência, o prompt para o agente e o reteste, custa R$ 49, pagamento único. O Plano Fundador custa US$ 19/mês: monitoramento diário das páginas públicas hoje, e as jornadas do Cloud no mesmo preço quando lançarem; dá para assinar sem testar antes e cancelar sozinho quando quiser em /pt/billing. Os pagamentos são reembolsáveis a pedido em até ${R} dias.`,
    },
  ] as FaqItem[],
  final: {
    title: "Descubra o que quebrou antes do seu usuário.",
    text: "Cole a URL do seu app. Em cerca de um minuto você sabe se as páginas públicas carregam, se as requisições funcionam e se os links levam a algum lugar. Grátis, sem cadastro, só leitura.",
    submit: "Assinar o Plano Fundador",
    terms: ` a partir do dia em que você assina. Cancele sozinho quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
    checkTitle: "Quer pagar agora?",
    checkText: "O Plano Fundador verifica suas páginas públicas todo dia, te avisa por e-mail só quando algo novo quebra e trava seu preço para o que vem.",
    signupLead: "Quer testar o cadastro também?",
    signupLink: "Fazer o teste de cadastro",
  },
};

export const HOME_COPY: Record<Locale, HomeCopy> = { en, pt };
