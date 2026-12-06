import Link from "next/link";
import type { ReactNode } from "react";
import type { FaqItem } from "@/components/FaqList";
import { CHECK_LIMIT_PER_HOUR } from "@/lib/check/types";
import { FOUNDING_PERKS_LAUNCH, FOUNDING_PERKS_LAUNCH_PT, FOUNDING_PERKS_NOW, FOUNDING_PERKS_NOW_PT, FOUNDING_TERMS, STILLWORKS_URL } from "@/lib/founding";
import type { Locale } from "@/lib/i18n";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

/**
 * Os textos da home nos dois idiomas. A estrutura (seções, ícones, componentes) fica em components/home/HomePage.tsx;
 * aqui só o que se lê. O português não é tradução palavra por palavra: é o mesmo argumento, escrito para quem lê em português.
 *
 * Posicionamento (dezembro de 2026): a Publishub testa apps feitos com IA num navegador real e mostra páginas
 * quebradas, requisições que falham e outros problemas antes do usuário. A home vende o que existe hoje (o Publishub
 * Check, grátis) e mostra o resto num quadro com três estados: disponível, em desenvolvimento e no roadmap.
 *
 * Regra de honestidade: "disponível" só o que roda hoje neste repositório (lib/check/run.ts, o Monitor, a verificação
 * manual do fundador e o stillworks). Jornadas automáticas com login, comparação com a última versão que funcionava,
 * alertas desses fluxos e a verificação de segurança estão em desenvolvimento. Correção no chat e um fluxo mais amplo
 * de qualidade são roadmap. Nada de depoimento, métrica ou resultado inventado: o relatório de exemplo é marcado como
 * exemplo e sai do mesmo código do relatório real (content/home-demo.ts).
 */

const R = FOUNDING_TERMS.refundDays;

const en = {
  meta: {
    title: "Test your AI-built app in a real browser",
    description:
      "Publishub tests apps built with Lovable, Bolt, Cursor, Claude Code, Replit and v0 in a real browser. Find JavaScript crashes, failed requests and broken pages, with a report you can hand to your coding agent. Free check, results in about a minute.",
  },
  hero: {
    tags: ["Free · no sign-up", "Results in about a minute"],
    h1: "Don't let your next bug be found by a user.",
    // o trecho do h1 que ganha o marca-texto amarelo
    h1Mark: "found by a user.",
    sub: "Test your AI-built app in a real browser. Publishub finds broken pages, failed requests and JavaScript crashes, and shows you the evidence before your users run into them.",
    form: "Paste your app's URL to run a free check",
    sample: "See an example report",
    manualLead: "Need sign-up, login or checkout tested?",
    manualLink: "Get a free manual check",
    builtFor: "Works with apps built in",
  },
  problem: {
    eyebrow: "The problem",
    title: "AI made shipping fast. Knowing your app still works didn't get easier.",
    points: [
      {
        title: "AI builds in minutes",
        text: "Lovable, Bolt, Cursor, Claude Code and v0 turn a prompt into a deployed app the same afternoon.",
      },
      {
        title: "Failures hide behind “done”",
        text: "A change can build, pass lint and still leave a page blank, an API call failing or a link going nowhere. The agent that wrote it is usually the one telling you it works.",
      },
      {
        title: "Clicking through takes the time back",
        text: "Opening every page on desktop and phone after every deploy eats the hours the AI just saved you. So most people skip it.",
      },
    ],
    conclusion: "And the person who finds the problem is your user.",
    label: "A night you might recognize",
    timeline: [
      { time: "11:48 PM", text: "You ask for one small change." },
      { time: "11:52 PM", text: "The AI says: “Done. Everything works.”" },
      { time: "11:52 PM", text: "You deploy." },
      { time: "8:15 AM", text: "A user writes: “The pricing page is blank.”" },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Paste a URL. Get evidence, not guesses.",
    sub: "Publishub opens your deployed app the way a visitor does, and records what actually happens.",
    steps: [
      { title: "Paste your app's URL", text: "Any public URL, whatever tool built it and wherever it's hosted. No install, no SDK, no access to your code." },
      { title: "We open it in a real browser", text: "Chromium on desktop and on a phone-sized screen. We follow up to 3 key pages, like sign-up, login, pricing or dashboard, and test up to 25 internal links." },
      { title: "We record what breaks", text: "JavaScript crashes, failed requests to your app or API, pages that error or show “not found” and broken links. Plus mobile layout, load time, HTTPS and link previews." },
      { title: "You fix it, then check again", text: "Each problem comes with the page, the evidence and where to start. Paste the report into your coding agent, ship the fix and run the check again to confirm it's gone." },
    ],
    scope: "Read-only: the check never logs in, never submits forms and skips links like “log out” or “delete”.",
  },
  demo: {
    eyebrow: "See what you get",
    title: "From URL to a report your agent can act on.",
    sub: "This is the real report format, generated by the same code as a real check. The app and its problems are a made-up sample, so you can see the output before you run your own.",
    badge: "Sample report · demo app",
    step1: "1. Paste a URL",
    step2: "2. The check runs",
    step3: "3. Read the report",
    submit: "Check my app free",
    phases: ["Opening public pages…", "Checking responses…", "Looking for crashes…", "Writing your report…"],
    phaseNote: "About a minute",
    checksTitle: "Checks run",
    verdict: { pass: "Pass", warn: "Warning", fail: "Fail", skip: "Skipped" },
    found: (n: number) => `${n} possible problems found`,
    issuesTitle: "What we found",
    promptTitle: "Copy for your AI agent",
    promptText: "One click copies this into Claude Code, Cursor or any agent: the scope, every problem with its evidence, and an instruction to find the root cause before changing code.",
    promptShow: "Show the text the agent receives",
    cta: "Run this on my app",
  },
  why: {
    eyebrow: "Why Publishub",
    title: "It checks what your users see, not what the code claims.",
    items: [
      { title: "A real browser, not a code review", text: "Publishub doesn't read your source and guess. It loads your pages in Chromium and records what happens: errors thrown, requests that fail, pages that don't open." },
      { title: "Independent from the tool that wrote the code", text: "Your coding agent says “done”. Publishub is a second opinion from outside the agent, on the deployed app your users actually reach." },
      { title: "Evidence instead of vague suggestions", text: "Every problem in the report comes from something the browser observed: the route, the error message or HTTP status, and a concrete next step." },
      { title: "Made for AI-built apps", text: "Works with apps from Lovable, Bolt, v0, Replit, Cursor and Claude Code on any host, and writes the report to be pasted straight back into your agent." },
    ],
    note: "Publishub doesn't replace your test suite. It's an outside check of the deployed app, and it works even if you don't have tests yet.",
  },
  status: {
    eyebrow: "Product status",
    title: "What works today, and what's next.",
    sub: "We only call something available when you can use it today. Everything else is labeled.",
    columns: [
      {
        label: "Available now",
        items: [
          "Publishub Check: a free real-browser check of your public pages, on desktop and phone",
          "Detection of JavaScript crashes, failed requests, broken pages and broken internal links",
          "Mobile layout, load time, HTTPS and link preview checks",
          "A report with evidence and next steps, ready to copy into your coding agent",
          "Check again: compare a new run with the last one to confirm your fixes",
          "Publishub Monitor (beta): the same check every day, with an email only when something new breaks",
          "Manual tests of sign-up, login and checkout, done by the founder for Founding Customers",
        ],
      },
      {
        label: "In development",
        items: [
          "Automated tests of sign-up, login, checkout and other flows behind a login",
          "Each run compared with the last version that worked",
          "Frequent automated checks of those flows, with an alert only after a repeated failure",
          "Checks for the most common security mistakes in AI-built apps, like exposed keys. Not a full security audit",
        ],
      },
      {
        label: "On the roadmap",
        items: [
          "Fixes in a chat: send the file with the problem and review every change before you apply it",
          "Broader quality and reliability workflows for apps built with AI",
        ],
      },
    ],
    noDates: "No launch dates yet. Founding Customers and the launch list hear first.",
  },
  founder: {
    eyebrow: "A note from the founder",
    photoAlt: "Valmir, founder of Publishub",
    title: "Hi, I'm Valmir.",
    p1: "I'm a solo founder in Salvador, Brazil, and I build with the same AI tools you do. They made me faster than I ever imagined. They also taught me that “done” doesn't always mean “working”.",
    p2: "I'm building Publishub so that people who build alone get the safety net big teams take for granted: something that checks, every time, before your users do.",
    p3: (
      <>
        Every email to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> reaches me. Tell me what broke in your app, and what you&apos;d want Publishub to check first.
      </>
    ) as ReactNode,
    sign: `Valmir, founder of ${SITE_NAME}`,
  },
  plans: {
    eyebrow: "Pricing",
    title: "Start free. Pay only if you want your critical flows covered.",
    sub: "Both options work today. The free check covers your public pages; the founding plan covers the flows behind a login, by hand, until automated flow testing launches.",
    free: {
      name: "Free",
      price: "$0",
      tagline: "Publishub Check and Monitor, for your public pages",
      items: [
        "Real-browser check of your public pages, on desktop and phone",
        "A report with evidence, ready for your coding agent",
        "Check again to confirm fixes; share or delete any report",
        "Daily Monitor with an email only when something new breaks (beta)",
        `Up to ${CHECK_LIMIT_PER_HOUR} checks per hour`,
      ],
      note: "No sign-up. Email is optional: leave it to join the launch list. Unsubscribe anytime.",
      cta: "Check my app free",
    },
    founding: {
      name: "Founding Customers",
      badge: "Done by hand, by the founder",
      tagline: "For apps where sign-up, login or checkout can't break.",
      first: "Your first manual check is free: send your URL and the flows that matter, and get a report with screenshots within 48 hours. No card.",
      perksTitle: "If you subscribe, from day one:",
      perks: [...FOUNDING_PERKS_NOW] as string[],
      launchTitle: "Included at the same price when automated flow testing launches (in development, no date yet):",
      launchPerks: [...FOUNDING_PERKS_LAUNCH] as string[],
      billingA: "Charged",
      billingB: ` from the day you subscribe. Cancel anytime; your first payment is refundable on request within ${R} days.`,
      spotsWhy: `Because the checks are manual, there are ${FOUNDING_TERMS.spots} founding spots in total.`,
      cta: "Get my free manual check",
      details: "Everything about Founding Customers",
      secure: "Secure payments by Stripe. Cancel anytime by emailing",
      terms: "Full terms",
    },
  },
  stillworks: {
    eyebrow: "stillworks · the open-source engine",
    title: "Rather run it in your own environment?",
    p1: "stillworks is the open-source (MIT) engine behind Publishub: a CLI and MCP server that runs the same kind of check, and your own sign-up, login and checkout journeys, from your terminal, your agent or CI.",
    p2: "Publishub is for people who don't want to set that up and maintain it, or don't use a terminal at all.",
    cta: "See stillworks on GitHub",
  },
  feedback: {
    eyebrow: "Tell us what you think",
    title: "Would you trust this with your app?",
    sub: "Read-only by default and the redaction of keys and emails in reports both started as someone's comment.",
    body: "Tell us what's missing, what you'd change, or why it's not for you. It goes straight to the founder, and it shapes what we build next.",
  },
  faqTitle: "Questions",
  faq: [
    {
      q: "Is Publishub a social media or content tool?",
      a: "No. Publishub doesn't publish, schedule or analyze posts, videos or social profiles. It tests web apps: you paste the URL of an app you built (often with Lovable, Bolt, v0, Replit, Cursor or Claude Code) and it opens the app in a real browser to find crashes, failed requests and broken pages.",
    },
    {
      q: "What exactly does the free check test?",
      a: "It opens your URL in a real Chromium browser on desktop and on a phone-sized screen, records JavaScript errors, console errors and failed network requests, opens up to 3 of your key pages (like sign-up, login, pricing or dashboard), tests up to 25 internal links, and checks mobile layout, load time, HTTPS and link previews. It takes about a minute and includes screenshots.",
    },
    {
      q: "Will it change anything in my app?",
      a: "No. It only opens public pages. It never logs in, never submits a form, never creates accounts and skips links that look like they change data, such as log out or delete.",
    },
    {
      q: "Does it test sign-up, login or checkout?",
      a: (
        <>
          Not automatically yet: that&apos;s in development. Today the <Link href="/check">free check</Link> covers public pages. If you need those flows tested now, Founding Customers get them tested by hand by the founder,
          starting with a free first check.
        </>
      ),
    },
    {
      q: "Which apps can I check?",
      a: "Any public URL you own or are allowed to test: apps built with Lovable, Bolt, v0, Replit, Cursor or Claude Code, hosted on Vercel, Netlify or anywhere else. Local addresses (localhost) and private networks can't be checked from the website; use stillworks for those.",
    },
    {
      q: "Who can see my report?",
      a: "Only people you give the link to. Reports have a long random address that isn't listed anywhere or indexed by search engines, and keys, tokens and emails are redacted from the evidence. You can delete a report and its screenshots from the browser you used.",
    },
    {
      q: "Does Publishub replace my automated tests?",
      a: "No. It's an independent check from outside your code, on the deployed app. It's useful alongside a test suite, and on its own if you don't have one yet.",
    },
    {
      q: "Does Publishub check security?",
      a: "Not today. Checks for the most common security mistakes in AI-built apps (like keys exposed in the browser) are in development. Even then, it won't be a full security audit.",
    },
    {
      q: "What does it cost?",
      a: `Publishub Check and the Monitor beta are free. Founding Customers start with a free manual check; if you want weekly manual checks after that, the founding plan is charged monthly from the day you subscribe. Cancel anytime; your first payment is refundable on request within ${R} days. When automated flow testing launches, it's included at the same price.`,
    },
    {
      q: "What's the difference between stillworks and Publishub?",
      a: (
        <>
          <a href={STILLWORKS_URL}>stillworks</a> is free and open source (MIT): you run it yourself, from your terminal, your agent or CI, and write your own journeys. Publishub is the hosted product: paste a URL in
          the browser, no setup.
        </>
      ),
    },
  ] as FaqItem[],
  final: {
    title: "Find out what's broken before your users do.",
    text: "Paste your app's URL. In about a minute you'll know whether your public pages load, your requests succeed and your links work.",
    waitlistTitle: "Not ready to run a check?",
    waitlistText: "Join the launch list to hear when automated flow testing is available. Only launch emails, unsubscribe anytime.",
    submit: "Join the launch list",
  },
};

export type HomeCopy = typeof en;

const pt: HomeCopy = {
  meta: {
    title: "Teste seu app feito com IA num navegador real",
    description:
      "A Publishub testa apps feitos com Lovable, Bolt, Cursor, Claude Code, Replit e v0 num navegador real. Encontre erros de JavaScript, requisições com falha e páginas quebradas, com um relatório para entregar ao seu agente de IA. Teste grátis, resultado em cerca de um minuto.",
  },
  hero: {
    tags: ["Grátis · sem cadastro", "Resultado em cerca de 1 minuto"],
    h1: "Não deixe o próximo bug ser descoberto pelo seu usuário.",
    h1Mark: "descoberto pelo seu usuário.",
    sub: "Teste seu app feito com IA num navegador real. A Publishub encontra páginas quebradas, requisições que falham e erros de JavaScript, e mostra a evidência antes que seus usuários topem com eles.",
    form: "Cole a URL do seu app para fazer um teste grátis",
    sample: "Ver um relatório de exemplo",
    manualLead: "Precisa testar cadastro, login ou checkout?",
    manualLink: "Peça uma verificação manual grátis",
    builtFor: "Funciona com apps feitos no",
  },
  problem: {
    eyebrow: "O problema",
    title: "A IA deixou publicar rápido. Saber se o app continua funcionando não ficou mais fácil.",
    points: [
      {
        title: "A IA constrói em minutos",
        text: "Lovable, Bolt, Cursor, Claude Code e v0 transformam um prompt num app publicado na mesma tarde.",
      },
      {
        title: "As falhas se escondem atrás do “pronto”",
        text: "Uma mudança pode compilar, passar no lint e ainda deixar uma página em branco, uma chamada de API falhando ou um link que não leva a lugar nenhum. E quem diz que funciona costuma ser o agente que escreveu.",
      },
      {
        title: "Clicar em tudo devolve o tempo que a IA economizou",
        text: "Abrir cada página no desktop e no celular depois de cada deploy come as horas que a IA te deu. Por isso quase ninguém faz.",
      },
    ],
    conclusion: "E quem descobre o problema é o seu usuário.",
    label: "Uma noite que você talvez conheça",
    timeline: [
      { time: "23:48", text: "Você pede uma mudança pequena." },
      { time: "23:52", text: "A IA diz: “Pronto. Está tudo funcionando.”" },
      { time: "23:52", text: "Você publica." },
      { time: "08:15", text: "Um usuário escreve: “A página de preços está em branco.”" },
    ],
  },
  how: {
    eyebrow: "Como funciona",
    title: "Cole uma URL. Receba evidência, não palpite.",
    sub: "A Publishub abre o seu app publicado como um visitante faria, e registra o que realmente acontece.",
    steps: [
      { title: "Cole a URL do seu app", text: "Qualquer URL pública, de qualquer ferramenta e hospedagem. Sem instalar nada, sem SDK, sem acesso ao seu código." },
      { title: "Abrimos num navegador real", text: "Chromium no desktop e numa tela de celular. Seguimos até 3 páginas importantes, como cadastro, login, preços ou painel, e testamos até 25 links internos." },
      { title: "Registramos o que quebra", text: "Erros de JavaScript, requisições ao seu app ou API que falham, páginas com erro ou “não encontrado” e links quebrados. E também layout no celular, tempo de carregamento, HTTPS e prévia de link." },
      { title: "Você corrige e testa de novo", text: "Cada problema vem com a página, a evidência e por onde começar. Cole o relatório no seu agente de IA, publique a correção e rode o teste de novo para confirmar." },
    ],
    scope: "Só leitura: o teste nunca faz login, nunca envia formulários e pula links como “sair” ou “apagar”.",
  },
  demo: {
    eyebrow: "Veja o que você recebe",
    title: "Da URL a um relatório que seu agente consegue usar.",
    sub: "Este é o formato real do relatório, gerado pelo mesmo código de um teste de verdade. O app e os problemas são um exemplo inventado, para você ver o resultado antes de testar o seu.",
    badge: "Relatório de exemplo · app de demonstração",
    step1: "1. Cole uma URL",
    step2: "2. O teste roda",
    step3: "3. Leia o relatório",
    submit: "Testar meu app grátis",
    phases: ["Abrindo páginas públicas…", "Verificando respostas…", "Procurando crashes…", "Gerando relatório…"],
    phaseNote: "Cerca de um minuto",
    checksTitle: "Verificações",
    verdict: { pass: "Ok", warn: "Aviso", fail: "Falhou", skip: "Pulado" },
    found: (n: number) => `${n} possíveis problemas encontrados`,
    issuesTitle: "O que encontramos",
    promptTitle: "Copie para o seu agente de IA",
    promptText: "Um clique copia isto para o Claude Code, o Cursor ou outro agente: o escopo, cada problema com a evidência e a instrução de achar a causa antes de mexer no código.",
    promptShow: "Mostrar o texto que o agente recebe",
    cta: "Testar o meu app assim",
  },
  why: {
    eyebrow: "Por que a Publishub",
    title: "Ela confere o que seu usuário vê, não o que o código promete.",
    items: [
      { title: "Um navegador real, não uma revisão de código", text: "A Publishub não lê seu código e chuta. Ela carrega suas páginas no Chromium e registra o que acontece: erros, requisições que falham, páginas que não abrem." },
      { title: "Independente de quem escreveu o código", text: "Seu agente diz “pronto”. A Publishub é uma segunda opinião de fora do agente, no app publicado que seus usuários acessam." },
      { title: "Evidência em vez de sugestão vaga", text: "Cada problema do relatório vem de algo que o navegador observou: a rota, a mensagem de erro ou o status HTTP, e um próximo passo concreto." },
      { title: "Feita para apps criados com IA", text: "Funciona com apps do Lovable, Bolt, v0, Replit, Cursor e Claude Code, em qualquer hospedagem, e escreve o relatório para colar direto no seu agente." },
    ],
    note: "A Publishub não substitui seus testes automatizados. Ela é uma verificação de fora, no app publicado, e funciona mesmo se você ainda não tem testes.",
  },
  status: {
    eyebrow: "Estado do produto",
    title: "O que funciona hoje, e o que vem depois.",
    sub: "Só chamamos de disponível o que você pode usar hoje. O resto vem marcado.",
    columns: [
      {
        label: "Disponível hoje",
        items: [
          "Publishub Check: teste grátis das páginas públicas num navegador real, no desktop e no celular",
          "Detecção de erros de JavaScript, requisições com falha, páginas quebradas e links internos quebrados",
          "Verificação de layout no celular, tempo de carregamento, HTTPS e prévia de link",
          "Um relatório com evidência e próximos passos, pronto para copiar para o seu agente",
          "Testar de novo: compare uma nova execução com a anterior para confirmar as correções",
          "Publishub Monitor (beta): o mesmo teste todo dia, com e-mail só quando algo novo quebrar",
          "Teste manual de cadastro, login e checkout, feito pelo fundador para Founding Customers",
        ],
      },
      {
        label: "Em desenvolvimento",
        items: [
          "Teste automático de cadastro, login, checkout e outros fluxos com login",
          "Cada execução comparada com a última versão que funcionava",
          "Verificação automática frequente desses fluxos, com alerta só depois de uma falha repetida",
          "Verificação das falhas de segurança mais comuns em apps feitos com IA, como chaves expostas. Não é uma auditoria completa",
        ],
      },
      {
        label: "No roadmap",
        items: [
          "Correção no chat: envie o arquivo com o problema e revise cada mudança antes de aplicar",
          "Fluxos mais amplos de qualidade e confiabilidade para apps feitos com IA",
        ],
      },
    ],
    noDates: "Ainda sem datas de lançamento. Founding Customers e a lista de lançamento sabem primeiro.",
  },
  founder: {
    eyebrow: "Uma nota do fundador",
    photoAlt: "Valmir, fundador do Publishub",
    title: "Oi, eu sou o Valmir.",
    p1: "Sou um fundador solo em Salvador e construo com as mesmas ferramentas de IA que você. Elas me deixaram mais rápido do que eu imaginava. Também me ensinaram que “pronto” nem sempre quer dizer “funcionando”.",
    p2: "Estou construindo a Publishub para que quem constrói sozinho tenha a rede de proteção que times grandes têm: algo que confere, toda vez, antes dos seus usuários.",
    p3: (
      <>
        Todo e-mail para <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> chega em mim. Me conte o que quebrou no seu app e o que você gostaria que a Publishub verificasse primeiro.
      </>
    ) as ReactNode,
    sign: `Valmir, fundador da ${SITE_NAME}`,
  },
  plans: {
    eyebrow: "Preços",
    title: "Comece grátis. Pague só se quiser seus fluxos críticos cobertos.",
    sub: "As duas opções funcionam hoje. O teste grátis cobre as páginas públicas; o plano de fundador cobre os fluxos com login, à mão, até o teste automático de fluxos lançar.",
    free: {
      name: "Grátis",
      price: "US$ 0",
      tagline: "Publishub Check e Monitor, para as páginas públicas",
      items: [
        "Teste das páginas públicas num navegador real, no desktop e no celular",
        "Um relatório com evidência, pronto para o seu agente de IA",
        "Teste de novo para confirmar correções; compartilhe ou apague qualquer relatório",
        "Monitor diário com e-mail só quando algo novo quebrar (beta)",
        `Até ${CHECK_LIMIT_PER_HOUR} testes por hora`,
      ],
      note: "Sem cadastro. O e-mail é opcional: deixe para entrar na lista de lançamento. Saia quando quiser.",
      cta: "Testar meu app grátis",
    },
    founding: {
      name: "Founding Customers",
      badge: "Feito à mão, pelo fundador",
      tagline: "Para apps em que cadastro, login ou checkout não podem quebrar.",
      first: "A primeira verificação manual é grátis: mande a URL e os fluxos que importam, e receba um relatório com prints em até 48 horas. Sem cartão.",
      perksTitle: "Se você assinar, desde o primeiro dia:",
      perks: [...FOUNDING_PERKS_NOW_PT] as string[],
      launchTitle: "Incluído no mesmo preço quando o teste automático de fluxos lançar (em desenvolvimento, sem data):",
      launchPerks: [...FOUNDING_PERKS_LAUNCH_PT] as string[],
      billingA: "Cobrado",
      billingB: ` a partir do dia em que você assina. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
      spotsWhy: `Como as verificações são manuais, são ${FOUNDING_TERMS.spots} vagas de fundador no total.`,
      cta: "Quero minha verificação grátis",
      details: "Tudo sobre Founding Customers",
      secure: "Pagamento seguro pelo Stripe. Cancele quando quiser pelo e-mail",
      terms: "Termos completos (em inglês)",
    },
  },
  stillworks: {
    eyebrow: "stillworks · o motor open source",
    title: "Prefere rodar no seu próprio ambiente?",
    p1: "O stillworks é o motor open source (MIT) da Publishub: um CLI e servidor MCP que faz o mesmo tipo de teste, e roda suas próprias jornadas de cadastro, login e checkout, no terminal, pelo agente ou no CI.",
    p2: "A Publishub é para quem não quer configurar e manter isso, ou nem usa terminal.",
    cta: "Ver o stillworks no GitHub",
  },
  feedback: {
    eyebrow: "Diga o que você acha",
    title: "Você confiaria isso ao seu app?",
    sub: "O modo só leitura por padrão e a remoção de chaves e e-mails dos relatórios começaram como o comentário de alguém.",
    body: "Diga o que está faltando, o que você mudaria ou por que não é para você. Vai direto para o fundador e decide o que construímos a seguir.",
  },
  faqTitle: "Dúvidas",
  faq: [
    {
      q: "O Publishub é uma ferramenta de redes sociais ou de conteúdo?",
      a: "Não. O Publishub não publica, não agenda e não analisa posts, vídeos ou perfis. Ele testa apps web: você cola a URL de um app que construiu (muitas vezes com Lovable, Bolt, v0, Replit, Cursor ou Claude Code) e ele abre o app num navegador de verdade para achar crashes, requisições com falha e páginas quebradas.",
    },
    {
      q: "O que o teste grátis verifica exatamente?",
      a: "Ele abre sua URL num navegador Chromium de verdade, no desktop e numa tela de celular, registra erros de JavaScript, erros de console e requisições de rede que falharam, abre até 3 páginas importantes (como cadastro, login, preços ou painel), testa até 25 links internos e confere layout no celular, tempo de carregamento, HTTPS e prévia de link. Leva cerca de um minuto e inclui capturas de tela.",
    },
    {
      q: "Ele muda alguma coisa no meu app?",
      a: "Não. Ele só abre páginas públicas. Nunca faz login, nunca envia formulários, nunca cria contas e pula links que parecem mudar dados, como sair ou apagar.",
    },
    {
      q: "Ele testa cadastro, login ou checkout?",
      a: (
        <>
          Não automaticamente ainda: isso está em desenvolvimento. Hoje o <Link href="/pt/check">teste grátis</Link> cobre as páginas públicas. Se você precisa desses fluxos testados agora, Founding Customers recebem o teste
          feito à mão pelo fundador, começando por uma primeira verificação grátis.
        </>
      ),
    },
    {
      q: "Quais apps posso testar?",
      a: "Qualquer URL pública que seja sua ou que você tenha permissão para testar: apps feitos com Lovable, Bolt, v0, Replit, Cursor ou Claude Code, na Vercel, Netlify ou em qualquer lugar. Endereços locais (localhost) e redes privadas não podem ser testados pelo site; use o stillworks para isso.",
    },
    {
      q: "Quem pode ver meu relatório?",
      a: "Só quem recebe o link de você. O relatório tem um endereço longo e aleatório, que não aparece em lugar nenhum nem é indexado por buscadores, e chaves, tokens e e-mails são removidos da evidência. Você pode apagar o relatório e as capturas no navegador que usou.",
    },
    {
      q: "A Publishub substitui meus testes automatizados?",
      a: "Não. Ela é uma verificação independente, de fora do código, no app publicado. Ajuda junto com seus testes, e sozinha se você ainda não tem nenhum.",
    },
    {
      q: "A Publishub verifica segurança?",
      a: "Hoje não. A verificação das falhas de segurança mais comuns em apps feitos com IA (como chaves expostas no navegador) está em desenvolvimento. Mesmo assim, não vai ser uma auditoria completa de segurança.",
    },
    {
      q: "Quanto custa?",
      a: `O Publishub Check e o Monitor (beta) são grátis. Founding Customers começam com uma verificação manual grátis; se quiser verificação manual semanal depois, o plano de fundador é cobrado todo mês a partir do dia em que você assina. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias. Quando o teste automático de fluxos lançar, ele entra no mesmo preço.`,
    },
    {
      q: "Qual a diferença entre o stillworks e a Publishub?",
      a: (
        <>
          O <a href={STILLWORKS_URL}>stillworks</a> é grátis e open source (MIT): você roda sozinho, no terminal, pelo agente ou no CI, e escreve suas jornadas. A Publishub é o produto hospedado: cole uma URL no navegador,
          sem configurar nada.
        </>
      ),
    },
  ] as FaqItem[],
  final: {
    title: "Descubra o que está quebrado antes dos seus usuários.",
    text: "Cole a URL do seu app. Em cerca de um minuto você sabe se as páginas públicas carregam, se as requisições funcionam e se os links levam a algum lugar.",
    waitlistTitle: "Ainda não quer testar?",
    waitlistText: "Entre na lista de lançamento para saber quando o teste automático de fluxos estiver disponível. Só e-mails sobre o lançamento, saia quando quiser.",
    submit: "Entrar na lista",
  },
};

export const HOME_COPY: Record<Locale, HomeCopy> = { en, pt };
