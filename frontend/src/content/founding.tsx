import Link from "next/link";
import type { ReactNode } from "react";
import type { FaqItem } from "@/components/FaqList";
import { FOUNDING_PERKS_LAUNCH, FOUNDING_PERKS_LAUNCH_PT, FOUNDING_PERKS_NOW, FOUNDING_PERKS_NOW_PT, FOUNDING_TERMS } from "@/lib/founding";
import type { Locale } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";

/**
 * Os textos da página do Founding Customers (/founding e /pt/founding). A vaga tem duas partes: o que o fundador faz
 * à mão desde a semana da reserva (FOUNDING_PERKS_NOW) e o produto automático no lançamento (FOUNDING_PERKS_LAUNCH).
 * O produto automático ainda não existe e não tem data: a página diz isso, sem esconder.
 */

const N = FOUNDING_TERMS.noticeDays;
const R = FOUNDING_TERMS.refundDays;
const S = FOUNDING_TERMS.spots;

const en = {
  meta: {
    title: `Founding Customers: ${S} spots, $0 today`,
    description: `Know your sign-up broke before your users do. The founder maps and checks the 5 critical flows of your app by hand, starting this week. ${S} spots. $0 today, nothing charged before launch.`,
  },
  hero: {
    eyebrow: "Founding Customers · Pre-launch",
    title: "Know your sign-up broke before your users do.",
    sub: `I'll personally map and check the 5 flows in your app that must never break, starting this week. ${S} spots.`,
    reserve: "Claim a founding spot",
    zero: "$0 today. Nothing is charged before launch.",
    afterLaunch: "after launch",
  },
  problem: {
    title: "The problem isn't writing code. It's knowing it still works.",
    p1: "AI tools make building apps fast. But a change can compile, pass lint and tests, and still break sign-up, login, a form or checkout.",
    p2: "For solo founders and small teams, there's no QA team to click through every journey after every change.",
    p3: "In the end, the person who finds the problem is your user.",
  },
  perks: {
    title: "What Founding Customers get.",
    nowTitle: "Starting this week, done by me",
    nowItems: [...FOUNDING_PERKS_NOW] as string[],
    launchTitle: `When ${SITE_NAME} launches, automated`,
    launchItems: [...FOUNDING_PERKS_LAUNCH] as string[],
    zero: "Reserving costs $0 today. Nothing is charged before launch, including the manual checks.",
    notYet: `The automated product is still in development, and there's no launch date yet. Until it's ready, I do the checks by hand. That's why there are only ${S} spots.`,
  },
  how: {
    title: "How it works.",
    steps: [
      "You claim a spot ($0 today).",
      "Within 48 hours, I email you to book a 20-minute call.",
      "On the call, we pick the 5 flows that must never break.",
      "That same week, you get your first report, with screenshots.",
      "Until launch, I re-check every week. If something breaks, you hear from me.",
    ],
  },
  who: {
    title: "Who it's for.",
    items: ["Solo founders", "Technical SaaS founders", "Independent developers", "Small teams", "People building with Lovable, Bolt or v0", "People who don't use a terminal or CI"],
  },
  terms: {
    title: "The reservation, in detail",
    step1: (
      <>
        <strong>Today:</strong> you reserve with your card. Stripe stores it securely and <strong>you&apos;re charged $0</strong>. No subscription starts.
      </>
    ) as ReactNode,
    step2: (
      <>
        <strong>At launch:</strong> we email you at least {N} days before your first charge, with the exact date. Cancel before then and you pay nothing.
      </>
    ) as ReactNode,
    step3a: "After that:",
    step3b: `, billed monthly at the founding price. Cancel anytime; your first payment is refundable on request within ${R} days.`,
    full: "Full terms",
  },
  founder: {
    photoAlt: `Valmir, founder of ${SITE_NAME}`,
    title: "Who does the checks: me.",
    p1: "I'm Valmir, a solo founder in Salvador, Brazil. I build with the same AI tools you do, and I learned the hard way that “done” doesn't always mean “working”.",
    p2: `Until ${SITE_NAME} is automated, every Founding Customer gets me: I open your app, run your flows, and tell you what broke. It doesn't scale, and that's the point. It's how I'll learn what the product needs to catch.`,
    sign: `Valmir, founder of ${SITE_NAME}`,
  },
  faqTitle: "Questions",
  faq: [
    { q: "Does the reservation charge anything today?", a: "No. Reserving costs $0 today and nothing is charged before launch, including the manual checks." },
    {
      q: "What do I get before launch?",
      a: "A 20-minute call to pick your 5 critical flows, a first report with screenshots that same week, a re-check every week (and after deploys you tell me about), and an email from me if something breaks. It's done by hand, so it's best effort, not a guaranteed uptime monitor.",
    },
    { q: `Why only ${S} spots?`, a: `Because the checks are manual until launch, and I do them myself. ${S} is how many apps I can check well every week.` },
    {
      q: "When will continuous checks be available?",
      a: (
        <>
          For your sign-up, login and checkout, we&apos;re still building it, and there&apos;s no launch date yet. <Link href="/#early-access">Join the waitlist</Link> to follow the launch. For public pages, it&apos;s available now: run a <Link href="/check">free check</Link> and turn on the daily check from the report (beta).
        </>
      ),
    },
    { q: "Does Publishub replace automated tests?", a: "No. It's an external, independent layer of verification." },
    { q: "Does Publishub write or fix code?", a: "No. It shows what broke. You or your agent fix it." },
    { q: "Is Publishub a security scanner?", a: "No. It doesn't look for data leaks or vulnerabilities." },
    {
      q: "Can I try something today?",
      a: (
        <>
          Yes. The <Link href="/check">free check</Link> opens your app&apos;s public pages in a real browser and lists crashes, failed requests and broken pages. It&apos;s read-only: it never logs in
          and never submits forms.
        </>
      ),
    },
  ] as FaqItem[],
  final: {
    title: "Ship with more confidence.",
    reserve: "Claim a founding spot",
    check: "Or check your app free first",
  },
};

export type FoundingCopy = typeof en;

const pt: FoundingCopy = {
  meta: {
    title: `Founding Customers: ${S} vagas, US$ 0 hoje`,
    description: `Saiba que seu cadastro quebrou antes dos seus usuários. O fundador mapeia e verifica à mão os 5 fluxos críticos do seu app, a partir desta semana. ${S} vagas. US$ 0 hoje, nada cobrado antes do lançamento.`,
  },
  hero: {
    eyebrow: "Founding Customers · Pré-lançamento",
    title: "Saiba que seu cadastro quebrou antes dos seus usuários.",
    sub: `Eu mapeio e verifico pessoalmente os 5 fluxos do seu app que nunca podem quebrar, a partir desta semana. ${S} vagas.`,
    reserve: "Quero uma vaga de fundador",
    zero: "US$ 0 hoje. Não haverá cobrança antes do lançamento.",
    afterLaunch: "depois do lançamento",
  },
  problem: {
    title: "O problema não é escrever código. É saber se ele continua funcionando.",
    p1: "Ferramentas de IA aceleram a criação de apps. Mas uma mudança pode compilar, passar no lint e nos testes, e ainda quebrar cadastro, login, formulário ou checkout.",
    p2: "Para fundadores solo e times pequenos, não existe um time de QA para clicar em todas as jornadas depois de cada mudança.",
    p3: "No fim, quem descobre o problema é o usuário.",
  },
  perks: {
    title: "O que entra para Founding Customers.",
    nowTitle: "A partir desta semana, feito por mim",
    nowItems: [...FOUNDING_PERKS_NOW_PT] as string[],
    launchTitle: `Quando a ${SITE_NAME} lançar, automático`,
    launchItems: [...FOUNDING_PERKS_LAUNCH_PT] as string[],
    zero: "A reserva é por US$ 0 hoje. Não haverá cobrança antes do lançamento, nem pelas verificações manuais.",
    notYet: `O produto automático ainda está em desenvolvimento, e ainda não há data de lançamento. Até ele ficar pronto, eu faço as verificações à mão. Por isso são só ${S} vagas.`,
  },
  how: {
    title: "Como funciona.",
    steps: [
      "Você garante sua vaga (US$ 0 hoje).",
      "Em até 48 horas, te mando um e-mail para marcar uma call de 20 minutos.",
      "Na call, escolhemos os 5 fluxos que nunca podem quebrar.",
      "Na mesma semana, você recebe o primeiro relatório, com prints.",
      "Até o lançamento, verifico de novo toda semana. Se algo quebrar, você fica sabendo por mim.",
    ],
  },
  who: {
    title: "Para quem é.",
    items: ["Fundadores solo", "Fundadores técnicos de SaaS", "Devs independentes", "Times pequenos", "Quem usa Lovable, Bolt ou v0", "Quem não usa terminal nem CI"],
  },
  terms: {
    title: "A reserva, em detalhes",
    step1: (
      <>
        <strong>Hoje:</strong> você reserva com o seu cartão. O Stripe guarda com segurança e <strong>cobra US$ 0</strong>. Nenhuma assinatura começa.
      </>
    ) as ReactNode,
    step2: (
      <>
        <strong>No lançamento:</strong> avisamos por e-mail pelo menos {N} dias antes da primeira cobrança, com a data exata. Cancele antes e você não paga nada.
      </>
    ) as ReactNode,
    step3a: "Depois disso:",
    step3b: `, cobrado por mês no preço de fundador. Cancele quando quiser; o primeiro pagamento é reembolsável a pedido em até ${R} dias.`,
    full: "Termos completos (em inglês)",
  },
  founder: {
    photoAlt: `Valmir, fundador da ${SITE_NAME}`,
    title: "Quem faz as verificações: eu.",
    p1: "Sou o Valmir, fundador solo em Salvador. Construo com as mesmas ferramentas de IA que você e aprendi do jeito difícil que “pronto” nem sempre quer dizer “funcionando”.",
    p2: `Até a ${SITE_NAME} ser automática, todo Founding Customer tem a mim: eu abro seu app, rodo seus fluxos e te conto o que quebrou. Não escala, e é de propósito. É assim que vou aprender o que o produto precisa pegar.`,
    sign: `Valmir, fundador da ${SITE_NAME}`,
  },
  faqTitle: "Dúvidas",
  faq: [
    { q: "A reserva cobra algo hoje?", a: "Não. A reserva é por US$ 0 hoje e não haverá cobrança antes do lançamento, nem pelas verificações manuais." },
    {
      q: "O que eu recebo antes do lançamento?",
      a: "Uma call de 20 minutos para escolher seus 5 fluxos críticos, um primeiro relatório com prints na mesma semana, uma nova verificação toda semana (e depois dos deploys que você me avisar) e um e-mail meu se algo quebrar. É feito à mão, então é o melhor esforço, não um monitor com garantia de disponibilidade.",
    },
    { q: `Por que só ${S} vagas?`, a: `Porque as verificações são manuais até o lançamento, e sou eu que faço. ${S} é quantos apps consigo verificar bem toda semana.` },
    {
      q: "Quando a verificação contínua estará disponível?",
      a: (
        <>
          Para cadastro, login e checkout, ainda estamos em desenvolvimento, e não há data de lançamento. <Link href="/pt#early-access">Entre na waitlist</Link> para acompanhar o lançamento. Para as páginas públicas, já está disponível: faça um <Link href="/pt/check">teste grátis</Link> e ligue a verificação diária no relatório (beta).
        </>
      ),
    },
    { q: "A Publishub substitui testes automatizados?", a: "Não. Ela é uma camada de verificação externa e independente." },
    { q: "A Publishub escreve ou corrige código?", a: "Não. Ela mostra o que quebrou. Quem corrige é você ou seu agente." },
    { q: "A Publishub é um scanner de segurança?", a: "Não. Ela não procura vazamento de dados nem vulnerabilidades." },
    {
      q: "Dá para testar alguma coisa hoje?",
      a: (
        <>
          Dá. O <Link href="/pt/check">teste grátis</Link> abre as páginas públicas do seu app num navegador de verdade e lista crashes, requisições que falham e páginas quebradas. É somente
          leitura: nunca faz login nem envia formulários.
        </>
      ),
    },
  ],
  final: {
    title: "Publique com mais confiança.",
    reserve: "Quero uma vaga de fundador",
    check: "Ou teste seu app grátis antes",
  },
};

export const FOUNDING_COPY: Record<Locale, FoundingCopy> = { en, pt };
