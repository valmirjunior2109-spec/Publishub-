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
    eyebrow: "Publishub Cloud · no terminal",
    title: "From your URL to a daily check, in four steps.",
    sub: "No SDK, no install and no access to your code. Publishub Cloud runs the stillworks engine on the app you deployed, the way a visitor uses it.",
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
        title: "Turn on the Monitor",
        text: "From the report, for US$ 19/month. Every day it runs the same check and emails you only when something NEW breaks. Cancel yourself anytime.",
      },
    ],
    today: "Covers public pages, read-only. A free sign-up test is in beta. Login and checkout journeys are in development.",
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
  status: {
    eyebrow: "Feature availability",
    title: "What works today, and what's next.",
    sub: "We only call something available when you can use it today. Everything else is labeled.",
    columns: [
      {
        label: "Available now",
        items: [
          "Free real-browser check of your public pages, on desktop and phone",
          "Detection of JavaScript crashes, failed requests, broken pages and broken internal links",
          "Sign-up test (beta): creates a real test account and reports pass, fail, unclear, blocked or not found, with the failing request and screenshots",
          "A free summary of every check; the full report with evidence, the agent prompt and re-checks for US$ 9, one-time",
          "Publishub Monitor: your public pages checked every day, with an email only when something new breaks (US$ 19/month)",
          "stillworks, open source: the verification loop on your machine (watch mode, dev-server detection, Claude Code hook, GitHub Action) and an MCP server where your agent writes and runs journeys",
        ],
      },
      {
        label: "In development",
        items: [
          "Automated login and checkout journeys",
          "Each run compared with the last version that worked",
          "Continuous checks of your journeys in Cloud, with an alert only after a repeated failure",
          "Checks for the most common security mistakes in AI-built apps, like exposed keys. Not a full security audit",
        ],
      },
      {
        label: "Planned",
        items: [
          "Repository and GitHub integration",
          "Publishub Agent: fixes the bug from the report and proves it with stillworks; you review before anything is applied",
        ],
      },
    ],
    noDates: "No launch dates yet. Monitor subscribers get them at the same price.",
  },
  plans: {
    eyebrow: "Pricing",
    title: "See the result free. Pay for the details, or for a check every day.",
    sub: "Everything works today, in US dollars, worldwide, fully automatic. The free check shows what's wrong; the full report shows how to fix it; the Monitor checks every day and emails you when something new breaks.",
    free: {
      name: "Free",
      price: "$0",
      tagline: "A check of your public pages and your sign-up, when you ask",
      items: [
        "Real-browser check of your public pages, on desktop and phone",
        "Sign-up test with a real test account (beta, free while in beta)",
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
      name: "Publishub Monitor",
      badge: "Automatic, every day",
      tagline: "For apps that can't break without you knowing.",
      first: `Run the free check, then turn on the monitor from the report. Your first payment is refundable on request within ${R} days.`,
      perksTitle: "If you subscribe, from day one:",
      whyTitle: FOUNDING_PRICE_WHY_TITLE,
      why: [...FOUNDING_PRICE_WHY] as string[],
      perks: [...FOUNDING_PERKS_NOW] as string[],
      launchTitle: "Included at the same price when they launch (in development, no date yet):",
      launchPerks: [...FOUNDING_PERKS_LAUNCH] as string[],
      billingA: "Charged",
      billingB: ` from the day you subscribe. Cancel yourself anytime at /billing; your first payment is refundable on request within ${R} days.`,
      cta: "Turn on daily monitoring",
      details: "Everything about the Monitor",
      secure: "Secure payments by Stripe. Cancel yourself anytime at",
      terms: "Full terms",
    },
  },
  faqTitle: "Questions",
  faq: [
    {
      q: "What is Publishub?",
      a: "A way to know your AI-built app broke before your users do. It opens your deployed app in a real browser and reports crashes, failed requests and broken pages with the evidence: free, once, or every day with the Monitor. It's built for apps made with Claude Code, Cursor, Lovable, Replit, Bolt and v0. It isn't a social media or publishing tool.",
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
      a: "Not yet: login and checkout journeys are in development. The sign-up test is in beta today.",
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
      a: `The public-page check shows a free summary (how many problems, what kind, and the most serious one in full), and the sign-up test (beta) is free. The full report, with every problem, the evidence, the agent prompt and re-checks, is US$ 9, one-time. The Publishub Monitor, which checks your public pages every day and emails you when something new breaks, is US$ 19/month, charged in US dollars from the day you subscribe. Cancel yourself anytime at /billing; your first payment is refundable on request within ${R} days.`,
    },
    {
      q: "Why pay US$ 19 if Publishub is still early?",
      a: `Because what it does today already saves you the daily routine of opening every page on desktop and phone after a deploy, for up to 3 apps (under US$ 6.50 each). Subscribing now locks your price: it stays US$ 19 while you stay subscribed, including login flows and more frequent checks when they launch. And if it isn't worth it, your first payment is refundable on request within ${R} days.`,
    },
  ] as FaqItem[],
  final: {
    title: "Find out what's broken before your users do.",
    text: "Paste your app's URL. In about a minute you'll know whether your public pages load, your requests succeed and your links work. Free, no sign-up, read-only.",
    submit: "Turn on daily monitoring",
    terms: ` from the day you subscribe. Cancel yourself anytime; your first payment is refundable on request within ${R} days.`,
    checkTitle: "Want to know the day it breaks?",
    checkText: "The Publishub Monitor checks your public pages every day and emails you only when something new breaks. Fully automatic.",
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
    eyebrow: "Publishub Cloud · sem terminal",
    title: "Da sua URL a uma verificação diária, em quatro passos.",
    sub: "Sem SDK, sem instalar nada e sem acesso ao seu código. O Publishub Cloud roda o motor do stillworks no app publicado, do jeito que um visitante usa.",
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
        title: "Ligue o Monitor",
        text: "No próprio relatório, por US$ 19/mês. Todo dia ele roda o mesmo teste e te avisa por e-mail só quando algo NOVO quebra. Cancele sozinho quando quiser.",
      },
    ],
    today: "Cobre as páginas públicas, só leitura. Um teste de cadastro grátis está em beta. Jornadas de login e checkout estão em desenvolvimento.",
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
  status: {
    eyebrow: "O que está disponível",
    title: "O que funciona hoje, e o que vem depois.",
    sub: "Só chamamos de disponível o que você pode usar hoje. O resto vem marcado.",
    columns: [
      {
        label: "Disponível hoje",
        items: [
          "Teste grátis das páginas públicas num navegador real, no desktop e no celular",
          "Detecção de erros de JavaScript, requisições com falha, páginas quebradas e links internos quebrados",
          "Teste de cadastro (beta): cria uma conta de teste real e diz se passou, falhou, ficou inconclusivo, foi bloqueado ou não achou o formulário, com a requisição que falhou e prints",
          "Um resumo grátis de cada teste; o relatório completo com evidência, o prompt para o agente e o reteste por R$ 49, pagamento único",
          "Publishub Monitor: suas páginas públicas verificadas todo dia, com e-mail só quando algo novo quebrar (US$ 19/mês)",
          "stillworks, open source: o loop de verificação na sua máquina (modo watch, detecção do servidor, hook do Claude Code, GitHub Action) e um servidor MCP em que seu agente escreve e roda jornadas",
        ],
      },
      {
        label: "Em desenvolvimento",
        items: [
          "Jornadas automáticas de login e checkout",
          "Cada execução comparada com a última versão que funcionava",
          "Testes contínuos das suas jornadas no Cloud, com alerta só depois de uma falha repetida",
          "Verificação das falhas de segurança mais comuns em apps feitos com IA, como chaves expostas. Não é uma auditoria completa",
        ],
      },
      {
        label: "Planejado",
        items: [
          "Integração com repositório e GitHub",
          "Publishub Agent: corrige o bug a partir do relatório e prova com o stillworks; você revisa antes de qualquer coisa ser aplicada",
        ],
      },
    ],
    noDates: "Ainda sem datas de lançamento. Quem assina o Monitor recebe no mesmo preço.",
  },
  plans: {
    eyebrow: "Preços",
    title: "Veja o resultado grátis. Pague pelos detalhes, ou pelo teste todo dia.",
    sub: "Tudo funciona hoje, em dólar, no mundo todo, tudo automático. O teste grátis mostra o que está errado; o relatório completo mostra como corrigir; o Monitor testa todo dia e te avisa por e-mail quando algo novo quebra.",
    free: {
      name: "Grátis",
      price: "US$ 0",
      tagline: "Um teste das páginas públicas e do cadastro, quando você pede",
      items: [
        "Teste das páginas públicas num navegador real, no desktop e no celular",
        "Teste de cadastro com uma conta de teste real (beta, grátis durante o beta)",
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
      name: "Publishub Monitor",
      badge: "Automático, todo dia",
      tagline: "Para apps que não podem quebrar sem você saber.",
      first: `Faça o teste grátis e ligue o monitor no relatório. A primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
      perksTitle: "Se você assinar, desde o primeiro dia:",
      whyTitle: FOUNDING_PRICE_WHY_TITLE_PT,
      why: [...FOUNDING_PRICE_WHY_PT] as string[],
      perks: [...FOUNDING_PERKS_NOW_PT] as string[],
      launchTitle: "Incluído no mesmo preço quando lançar (em desenvolvimento, sem data):",
      launchPerks: [...FOUNDING_PERKS_LAUNCH_PT] as string[],
      billingA: "Cobrado",
      billingB: ` a partir do dia em que você assina. Cancele sozinho quando quiser em /pt/billing; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
      cta: "Ligar o monitor diário",
      details: "Tudo sobre o Monitor",
      secure: "Pagamento seguro pelo Stripe. Cancele sozinho quando quiser em",
      terms: "Termos completos (em inglês)",
    },
  },
  faqTitle: "Dúvidas",
  faq: [
    {
      q: "O que é a Publishub?",
      a: "Um jeito de saber que seu app feito com IA quebrou antes dos seus usuários. Ela abre seu app publicado num navegador real e mostra erros, requisições com falha e páginas quebradas, com a evidência: grátis, uma vez, ou todo dia com o Monitor. É feita para apps criados com Claude Code, Cursor, Lovable, Replit, Bolt e v0. Não é uma ferramenta de redes sociais nem de publicação.",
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
      a: "Ainda não: as jornadas de login e checkout estão em desenvolvimento. O teste de cadastro está em beta hoje.",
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
      a: `O teste das páginas públicas mostra um resumo grátis (quantos problemas, de que tipo e o mais grave inteiro), e o teste de cadastro (beta) é grátis. O relatório completo, com todos os problemas, a evidência, o prompt para o agente e o reteste, custa R$ 49, pagamento único. O Publishub Monitor, que verifica suas páginas públicas todo dia e te avisa por e-mail quando algo novo quebra, custa US$ 19/mês, cobrado em dólar a partir do dia em que você assina. Cancele sozinho quando quiser em /pt/billing; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
    },
    {
      q: "Por que pagar US$ 19 se a Publishub ainda está no começo?",
      a: `Porque o que ela faz hoje já tira de você a rotina de abrir cada página no computador e no celular depois de cada deploy, para até 3 apps (menos de US$ 6,50 cada). Quem assina agora trava o preço: fica em US$ 19 enquanto seguir assinando, inclusive quando entrarem os fluxos com login e as verificações mais frequentes. E se não valer a pena, a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
    },
  ] as FaqItem[],
  final: {
    title: "Descubra o que quebrou antes do seu usuário.",
    text: "Cole a URL do seu app. Em cerca de um minuto você sabe se as páginas públicas carregam, se as requisições funcionam e se os links levam a algum lugar. Grátis, sem cadastro, só leitura.",
    submit: "Ligar o monitor diário",
    terms: ` a partir do dia em que você assina. Cancele sozinho quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
    checkTitle: "Quer saber no dia em que quebrar?",
    checkText: "O Publishub Monitor verifica suas páginas públicas todo dia e te avisa por e-mail só quando algo novo quebra. Tudo automático.",
    signupLead: "Quer testar o cadastro também?",
    signupLink: "Fazer o teste de cadastro",
  },
};

export const HOME_COPY: Record<Locale, HomeCopy> = { en, pt };
