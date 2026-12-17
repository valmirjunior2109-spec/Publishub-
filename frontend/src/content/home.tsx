import Link from "next/link";
import type { FaqItem } from "@/components/FaqList";
import { CHECK_LIMIT_PER_HOUR } from "@/lib/check/types";
import { FOUNDING_PERKS_LAUNCH, FOUNDING_PERKS_LAUNCH_PT, FOUNDING_PERKS_NOW, FOUNDING_PERKS_NOW_PT, FOUNDING_TERMS, STILLWORKS_URL } from "@/lib/founding";
import type { Locale } from "@/lib/i18n";

/**
 * Os textos da home nos dois idiomas. A estrutura (seções, ícones, componentes) fica em components/home/HomePage.tsx;
 * aqui só o que se lê.
 *
 * Posicionamento (dezembro de 2026): "AI builds software. Publishub makes it reliable." A Publishub é um agente de
 * qualidade de software para quem constrói com IA. O Agent é o produto principal, o Cloud roda os testes e guarda o
 * contexto ao longo do tempo, e o Workbench é onde a pessoa trabalha com eles.
 *
 * Regra de honestidade: "disponível" só o que roda hoje neste repositório:
 *   - o teste grátis das páginas públicas (lib/check/run.ts), com o relatório para o agente e o "testar de novo";
 *   - o teste de cadastro (lib/check/signup.ts, beta), só depois da meta tag de verificação (lib/server/signup-verify.ts);
 *   - o Monitor diário das páginas públicas (lib/server/monitors.ts, beta);
 *   - o stillworks (CLI e servidor MCP, open source) e a verificação manual do Founding Customers.
 * Login e checkout automáticos, monitoramento contínuo de jornadas e a checagem de falhas comuns de segurança estão
 * em desenvolvimento. Workbench, integração com GitHub/repositório e correções autônomas são planejados.
 * Nada de depoimento, número de clientes, estatística ou certificação. A tela do hero é uma ilustração e diz isso.
 */

const R = FOUNDING_TERMS.refundDays;

const en = {
  meta: {
    title: "AI software testing agent for apps built with AI",
    description:
      "Publishub is an autonomous software quality agent. It tests your app in a real browser, runs real user journeys like sign-up and finds crashes, failed requests and broken pages.",
    keywords: [
      "AI software testing",
      "AI testing agent",
      "AI QA agent",
      "test AI-built apps",
      "end-to-end testing",
      "real browser testing",
      "sign-up flow testing",
      "vibe coding testing",
      "Claude Code",
      "Cursor",
      "Lovable",
      "Replit",
    ],
  },
  hero: {
    // dezembro de 2026, o pivô: a promessa é o conserto pago (Publishub Fix, /fix); o resto da home continua como era
    tag: "Publishub Fix",
    h1: "Your AI-built app broke in production? I'll fix it.",
    // o trecho do h1 que ganha o marca-texto amarelo
    h1Mark: "I'll fix it.",
    sub: "Fixed within 48 hours, for a fixed price. Or your money back.",
    description:
      "Blank screen after deploy, login or checkout broken, works on localhost but not live. Built with Lovable, Bolt, v0, Cursor or Claude Code: tell me what broke, and I fix it.",
    ctaPrimary: "Fix my app",
    ctaSecondary: "See How It Works",
    liveLead: "Live today:",
    liveText: "a free real-browser check of your public pages, and a sign-up test (beta).",
    liveLink: "Run a free check",
    builtFor: "Built for people who build with",
  },
  // a tela do hero: uma ilustração do produto (não é um resultado real)
  console: {
    label: "Illustration of the Publishub Agent testing an app",
    caption: "Product illustration. The app and its results are a made-up example.",
    window: "Publishub · Workbench",
    project: "Project",
    host: "acme-app.vercel.app",
    connected: "Connected",
    agentTitle: "Agent",
    agentState: "Running",
    log: [
      "Opened the app in Chromium (desktop and phone)",
      "Found 4 key pages: home, pricing, sign-up, dashboard",
      "Planned the journey: create a test account",
      "Submitting the sign-up form…",
    ],
    progressTitle: "Browser test",
    progressStep: "Sign-up journey · step 3 of 4",
    issuesTitle: "Issues found",
    issues: [
      { level: "critical", text: "POST /api/signup returned 500 after submit" },
      { level: "warning", text: "TypeError on /pricing: plan is undefined" },
    ] as { level: "critical" | "warning"; text: string }[],
    reportTitle: "Report",
    reportText: "2 issues with screenshots, the failing request and a fix prompt for your coding agent",
    reportAction: "Copy for Claude Code",
  },
  how: {
    eyebrow: "How it works",
    title: "From your URL to a verified app, in four steps.",
    sub: "The Agent tests your app the way your users use it, in a real browser, and tells you what broke and why.",
    steps: [
      {
        title: "Connect your project",
        text: "Point Publishub at your app's URL. No SDK, no install, no access to your code. For tests that create data, like sign-up, you first prove the site is yours with a meta tag.",
      },
      {
        title: "The Agent understands your app",
        text: "It opens your app in Chromium on desktop and on a phone-sized screen, finds the pages that matter, like sign-up, login, pricing and dashboard, and maps your internal links.",
      },
      {
        title: "Execute real tests",
        text: "Real user journeys in a real browser: pages loading, links working, and a real sign-up with a fresh test account, recording every crash and failed request along the way.",
      },
      {
        title: "Understand and resolve issues",
        text: "Each issue comes with the failing request, the error and screenshots, in a report written to paste into Claude Code or Cursor. Ship the fix and run it again to confirm.",
      },
    ],
    today: "Running today: the public-page check, the sign-up test (beta) and a daily monitor (beta). Login and checkout journeys are in development.",
  },
  system: {
    eyebrow: "One connected system",
    title: "AI builds software. Publishub makes it reliable.",
    sub: "Three parts that work as one: the Agent does the testing, Cloud keeps it running and remembers, and Workbench is where you work with both.",
    todayLabel: "Today",
    parts: [
      {
        name: "Agent",
        tagline: "The intelligence behind software quality.",
        text: "Plans and runs tests in a real browser, reads what the browser saw and explains what broke, with the evidence.",
        status: "available",
        today: "Runs the free check and the sign-up test. Also open source as stillworks, a CLI and MCP server for your terminal, agent or CI.",
      },
      {
        name: "Cloud",
        tagline: "The infrastructure that keeps your applications continuously verified.",
        text: "Runs your tests on a schedule and keeps the history, so every run is compared with the last one that worked.",
        status: "partial",
        today: "A daily check of your public pages (beta), with an email only when something new breaks. Continuous testing of user journeys is in development.",
      },
      {
        name: "Workbench",
        tagline: "Your workspace for interacting with the Agent and managing software quality.",
        text: "One place to see runs, issues and reports, ask the Agent about a failure and track what's been fixed.",
        status: "planned",
        today: "Reports you can share, run again and delete. The full Workbench is planned.",
      },
    ] as { name: string; tagline: string; text: string; status: "available" | "partial" | "planned"; today: string }[],
    statusLabel: { available: "Available", partial: "Partly available", planned: "Planned" },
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
          "A report with evidence, ready to paste into your coding agent, and “check again” to confirm a fix",
          "Daily monitor of your public pages (beta), with an email only when something new breaks",
          "stillworks: the open-source engine, as a CLI and an MCP server",
          "Manual tests of sign-up, login and checkout by the founder, for Founding Customers",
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
          "Workbench: one workspace for runs, issues and the Agent",
          "Repository and GitHub integration",
          "Suggested fixes from the Agent, that you review before anything is applied",
        ],
      },
    ],
    noDates: "No launch dates yet. Founding Customers hear first.",
  },
  plans: {
    eyebrow: "Pricing",
    title: "Start free. Pay only if you want your critical flows covered.",
    sub: "Both options work today, in US dollars, worldwide. The free tier covers your public pages and your sign-up; the founding plan covers the flows behind a login, by hand, until automated journeys launch.",
    free: {
      name: "Free",
      price: "$0",
      tagline: "The Agent on your public pages and your sign-up",
      items: [
        "Real-browser check of your public pages, on desktop and phone",
        "Sign-up test with a real test account (beta, free while in beta)",
        "A report with evidence, ready for your coding agent",
        "Check again to confirm fixes; share or delete any report",
        "Daily monitor with an email only when something new breaks (beta)",
        `Up to ${CHECK_LIMIT_PER_HOUR} checks per hour`,
      ],
      note: "No sign-up needed to run a check.",
      cta: "Run a free check",
    },
    founding: {
      name: "Founding Customers",
      badge: "Done by hand, by the founder",
      tagline: "For apps where sign-up, login or checkout can't break.",
      first: `No free trial: your first payment is refundable on request within ${R} days. Within 48 hours of subscribing, I email you to set up your flows.`,
      perksTitle: "If you subscribe, from day one:",
      perks: [...FOUNDING_PERKS_NOW] as string[],
      launchTitle: "Included at the same price when automated journeys launch (in development, no date yet):",
      launchPerks: [...FOUNDING_PERKS_LAUNCH] as string[],
      billingA: "Charged",
      billingB: ` from the day you subscribe. Cancel anytime; your first payment is refundable on request within ${R} days.`,
      spotsWhy: `Because the checks are manual, there are ${FOUNDING_TERMS.spots} founding spots in total.`,
      cta: "Start weekly checks",
      details: "Everything about Founding Customers",
      secure: "Secure payments by Stripe. Cancel anytime by emailing",
      terms: "Full terms",
    },
  },
  faqTitle: "Questions",
  faq: [
    {
      q: "What is Publishub?",
      a: "An AI agent for software quality. It opens your deployed app in a real browser, runs real user journeys, and reports crashes, failed requests and broken pages with the evidence. It's built for apps made with Claude Code, Cursor, Lovable, Replit, Bolt and v0. It isn't a social media or publishing tool.",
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
      a: "Not automatically yet: login and checkout journeys are in development. The sign-up test is in beta today. If you need login or checkout tested now, Founding Customers get those flows tested by hand by the founder every week (paid plan).",
    },
    {
      q: "Does the Agent fix bugs for me?",
      a: "Not today. The Agent finds and explains issues, and the report is written so your coding agent can fix them. Suggested fixes that you review before applying are planned.",
    },
    {
      q: "Does Publishub check security?",
      a: "Not today. Checks for the most common security mistakes in AI-built apps (like keys exposed in the browser) are in development. Even then, it won't be a full security audit.",
    },
    {
      q: "What does it cost?",
      a: `The public-page check, the sign-up test (beta) and the daily monitor (beta) are free. Founding Customers get weekly manual checks of their critical flows: the founding plan is charged monthly in US dollars from the day you subscribe. Cancel anytime; your first payment is refundable on request within ${R} days. When automated journeys launch, they're included at the same price.`,
    },
  ] as FaqItem[],
  final: {
    title: "Need your sign-up, login and checkout checked now?",
    text: "Founding Customers get their critical flows tested by hand by the founder every week, with a report and screenshots when something breaks. When automated journeys launch, they're included at the same price.",
    submit: "Start weekly checks",
    terms: ` from the day you subscribe. Cancel anytime; your first payment is refundable on request within ${R} days.`,
    checkTitle: "Want to try it right now?",
    checkText: "Paste your app's URL. In about a minute you'll know whether your public pages load, your requests succeed and your links work.",
    signupLead: "Want your sign-up tested too?",
    signupLink: "Run the sign-up test",
  },
};

export type HomeCopy = typeof en;

const pt: HomeCopy = {
  meta: {
    title: "Agente de IA para testar software feito com IA",
    description:
      "A Publishub é um agente autônomo de qualidade de software. Ela testa seu app num navegador real, executa jornadas reais como o cadastro e encontra erros, requisições com falha e páginas quebradas.",
    keywords: [
      "teste de software com IA",
      "agente de testes com IA",
      "QA com IA",
      "testar app feito com IA",
      "teste end-to-end",
      "teste em navegador real",
      "teste de cadastro",
      "vibe coding",
      "Claude Code",
      "Cursor",
      "Lovable",
      "Replit",
    ],
  },
  hero: {
    tag: "Publishub Fix",
    h1: "Seu app feito com IA quebrou em produção? Eu conserto.",
    h1Mark: "Eu conserto.",
    sub: "Consertado em até 48 horas, por preço fixo. Ou devolvo o seu dinheiro.",
    description:
      "Tela branca depois do deploy, login ou checkout quebrado, funciona no localhost e não em produção. Feito com Lovable, Bolt, v0, Cursor ou Claude Code: me conte o que quebrou, e eu conserto.",
    ctaPrimary: "Consertar meu app",
    ctaSecondary: "Veja como funciona",
    liveLead: "No ar hoje:",
    liveText: "um teste grátis das suas páginas públicas num navegador real, e um teste de cadastro (beta).",
    liveLink: "Fazer um teste grátis",
    builtFor: "Feito para quem constrói com",
  },
  console: {
    label: "Ilustração do Agente da Publishub testando um app",
    caption: "Ilustração do produto. O app e os resultados são um exemplo inventado.",
    window: "Publishub · Workbench",
    project: "Projeto",
    host: "acme-app.vercel.app",
    connected: "Conectado",
    agentTitle: "Agente",
    agentState: "Rodando",
    log: [
      "Abriu o app no Chromium (desktop e celular)",
      "Encontrou 4 páginas importantes: início, preços, cadastro, painel",
      "Planejou a jornada: criar uma conta de teste",
      "Enviando o formulário de cadastro…",
    ],
    progressTitle: "Teste no navegador",
    progressStep: "Jornada de cadastro · passo 3 de 4",
    issuesTitle: "Problemas encontrados",
    issues: [
      { level: "critical", text: "POST /api/signup retornou 500 depois do envio" },
      { level: "warning", text: "TypeError em /pricing: plan is undefined" },
    ],
    reportTitle: "Relatório",
    reportText: "2 problemas com prints, a requisição que falhou e um prompt de correção para o seu agente",
    reportAction: "Copiar para o Claude Code",
  },
  how: {
    eyebrow: "Como funciona",
    title: "Da sua URL a um app verificado, em quatro passos.",
    sub: "O Agente testa seu app do jeito que seus usuários usam, num navegador real, e diz o que quebrou e por quê.",
    steps: [
      {
        title: "Conecte seu projeto",
        text: "Aponte a Publishub para a URL do seu app. Sem SDK, sem instalar nada, sem acesso ao seu código. Para testes que criam dados, como o cadastro, você antes prova que o site é seu com uma meta tag.",
      },
      {
        title: "O Agente entende seu app",
        text: "Ele abre o app no Chromium, no desktop e numa tela de celular, encontra as páginas que importam, como cadastro, login, preços e painel, e mapeia seus links internos.",
      },
      {
        title: "Execute testes reais",
        text: "Jornadas reais num navegador real: páginas carregando, links funcionando e um cadastro de verdade com uma conta de teste nova, registrando cada erro e requisição que falha.",
      },
      {
        title: "Entenda e resolva os problemas",
        text: "Cada problema vem com a requisição que falhou, o erro e os prints, num relatório feito para colar no Claude Code ou no Cursor. Publique a correção e rode de novo para confirmar.",
      },
    ],
    today: "No ar hoje: o teste das páginas públicas, o teste de cadastro (beta) e um monitor diário (beta). Jornadas de login e checkout estão em desenvolvimento.",
  },
  system: {
    eyebrow: "Um sistema conectado",
    title: "A IA constrói o software. A Publishub o torna confiável.",
    sub: "Três partes que funcionam como uma só: o Agent testa, o Cloud mantém tudo rodando e lembra, e o Workbench é onde você trabalha com os dois.",
    todayLabel: "Hoje",
    parts: [
      {
        name: "Agent",
        tagline: "A inteligência por trás da qualidade de software.",
        text: "Planeja e executa testes num navegador real, lê o que o navegador viu e explica o que quebrou, com a evidência.",
        status: "available",
        today: "Roda o teste grátis e o teste de cadastro. Também é open source como stillworks, um CLI e servidor MCP para o seu terminal, agente ou CI.",
      },
      {
        name: "Cloud",
        tagline: "A infraestrutura que mantém seus aplicativos verificados continuamente.",
        text: "Roda seus testes com agendamento e guarda o histórico, para comparar cada execução com a última que funcionou.",
        status: "partial",
        today: "Um teste diário das suas páginas públicas (beta), com e-mail só quando algo novo quebrar. O teste contínuo de jornadas está em desenvolvimento.",
      },
      {
        name: "Workbench",
        tagline: "Seu espaço para interagir com o Agente e gerenciar a qualidade de software.",
        text: "Um lugar para ver execuções, problemas e relatórios, perguntar ao Agente sobre uma falha e acompanhar o que já foi corrigido.",
        status: "planned",
        today: "Relatórios que você compartilha, roda de novo e apaga. O Workbench completo é planejado.",
      },
    ],
    statusLabel: { available: "Disponível", partial: "Disponível em parte", planned: "Planejado" },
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
          "Um relatório com evidência, pronto para colar no seu agente, e “testar de novo” para confirmar a correção",
          "Monitor diário das páginas públicas (beta), com e-mail só quando algo novo quebrar",
          "stillworks: o motor open source, como CLI e servidor MCP",
          "Teste manual de cadastro, login e checkout pelo fundador, para Founding Customers",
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
          "Workbench: um espaço para execuções, problemas e o Agente",
          "Integração com repositório e GitHub",
          "Correções sugeridas pelo Agente, que você revisa antes de qualquer coisa ser aplicada",
        ],
      },
    ],
    noDates: "Ainda sem datas de lançamento. Founding Customers sabem primeiro.",
  },
  plans: {
    eyebrow: "Preços",
    title: "Comece grátis. Pague só se quiser seus fluxos críticos cobertos.",
    sub: "As duas opções funcionam hoje, em dólar, no mundo todo. O plano grátis cobre as páginas públicas e o cadastro; o plano de fundador cobre os fluxos com login, à mão, até as jornadas automáticas lançarem.",
    free: {
      name: "Grátis",
      price: "US$ 0",
      tagline: "O Agente nas suas páginas públicas e no seu cadastro",
      items: [
        "Teste das páginas públicas num navegador real, no desktop e no celular",
        "Teste de cadastro com uma conta de teste real (beta, grátis durante o beta)",
        "Um relatório com evidência, pronto para o seu agente de IA",
        "Teste de novo para confirmar correções; compartilhe ou apague qualquer relatório",
        "Monitor diário com e-mail só quando algo novo quebrar (beta)",
        `Até ${CHECK_LIMIT_PER_HOUR} testes por hora`,
      ],
      note: "Não precisa de cadastro para testar.",
      cta: "Fazer um teste grátis",
    },
    founding: {
      name: "Founding Customers",
      badge: "Feito à mão, pelo fundador",
      tagline: "Para apps em que cadastro, login ou checkout não podem quebrar.",
      first: `Sem período grátis: a primeira mensalidade é reembolsável a pedido em até ${R} dias. Em até 48 horas depois de assinar, eu te mando um e-mail para combinar seus fluxos.`,
      perksTitle: "Se você assinar, desde o primeiro dia:",
      perks: [...FOUNDING_PERKS_NOW_PT] as string[],
      launchTitle: "Incluído no mesmo preço quando as jornadas automáticas lançarem (em desenvolvimento, sem data):",
      launchPerks: [...FOUNDING_PERKS_LAUNCH_PT] as string[],
      billingA: "Cobrado",
      billingB: ` a partir do dia em que você assina. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
      spotsWhy: `Como as verificações são manuais, são ${FOUNDING_TERMS.spots} vagas de fundador no total.`,
      cta: "Começar a verificação semanal",
      details: "Tudo sobre Founding Customers",
      secure: "Pagamento seguro pelo Stripe. Cancele quando quiser pelo e-mail",
      terms: "Termos completos (em inglês)",
    },
  },
  faqTitle: "Dúvidas",
  faq: [
    {
      q: "O que é a Publishub?",
      a: "Um agente de IA para qualidade de software. Ele abre seu app publicado num navegador real, executa jornadas reais de usuário e mostra erros, requisições com falha e páginas quebradas, com a evidência. É feito para apps criados com Claude Code, Cursor, Lovable, Replit, Bolt e v0. Não é uma ferramenta de redes sociais nem de publicação.",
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
      a: "Não automaticamente ainda: as jornadas de login e checkout estão em desenvolvimento. O teste de cadastro está em beta hoje. Se você precisa de login ou checkout testados agora, Founding Customers recebem esses fluxos testados à mão pelo fundador toda semana (plano pago).",
    },
    {
      q: "O Agente corrige os bugs para mim?",
      a: "Hoje não. O Agente encontra e explica os problemas, e o relatório é escrito para o seu agente de código corrigir. Correções sugeridas, que você revisa antes de aplicar, são planejadas.",
    },
    {
      q: "A Publishub verifica segurança?",
      a: "Hoje não. A verificação das falhas de segurança mais comuns em apps feitos com IA (como chaves expostas no navegador) está em desenvolvimento. Mesmo assim, não vai ser uma auditoria completa de segurança.",
    },
    {
      q: "Quanto custa?",
      a: `O teste das páginas públicas, o teste de cadastro (beta) e o monitor diário (beta) são grátis. Founding Customers têm os fluxos críticos verificados à mão toda semana: o plano de fundador é cobrado todo mês, em dólar, a partir do dia em que você assina. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias. Quando as jornadas automáticas lançarem, elas entram no mesmo preço.`,
    },
  ] as FaqItem[],
  final: {
    title: "Precisa do cadastro, login e checkout verificados agora?",
    text: "Founding Customers têm os fluxos críticos testados à mão pelo fundador toda semana, com relatório e prints quando algo quebra. Quando as jornadas automáticas lançarem, elas entram no mesmo preço.",
    submit: "Começar a verificação semanal",
    terms: ` a partir do dia em que você assina. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
    checkTitle: "Quer testar agora?",
    checkText: "Cole a URL do seu app. Em cerca de um minuto você sabe se as páginas públicas carregam, se as requisições funcionam e se os links levam a algum lugar.",
    signupLead: "Quer testar o cadastro também?",
    signupLink: "Fazer o teste de cadastro",
  },
};

export const HOME_COPY: Record<Locale, HomeCopy> = { en, pt };
