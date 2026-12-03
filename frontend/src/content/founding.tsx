import Link from "next/link";
import type { ReactNode } from "react";
import type { FaqItem } from "@/components/FaqList";
import { FOUNDING_CLOSES_LABEL, FOUNDING_FREE_STEPS, FOUNDING_FREE_STEPS_PT, FOUNDING_PERKS_LAUNCH, FOUNDING_PERKS_LAUNCH_PT, FOUNDING_PERKS_NOW, FOUNDING_PERKS_NOW_PT, FOUNDING_TERMS } from "@/lib/founding";
import type { Locale } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";

/**
 * Os textos da página do Founding Customers (/founding e /pt/founding), no funil de dezembro de 2026:
 *   1. a primeira verificação é grátis e feita à mão (a pessoa manda a URL; a call é opcional);
 *   2. quem quiser a verificação semanal assina, cobrado a partir do dia em que assina;
 *   3. o produto automático entra na mesma assinatura quando lançar, sem mudar o preço.
 * O produto automático ainda não existe e não tem data: a página diz isso, sem esconder.
 */

const R = FOUNDING_TERMS.refundDays;
const S = FOUNDING_TERMS.spots;

const en = {
  meta: {
    title: "Founding Customers: a free first check of your app",
    description: `Know your sign-up broke before your users do. Send your app's URL and get a hand-made report with screenshots within 48 hours, free. Weekly checks for ${S} founding customers.`,
  },
  hero: {
    eyebrow: "Founding Customers · Pre-launch",
    title: "Know your sign-up broke before your users do.",
    sub: "Send me your app's URL. I'll test the flows that matter by hand and email you a report with screenshots within 48 hours.",
    primary: "Get my free first check",
    zero: "Free. No card, no call needed.",
    subscribeLead: "Already sure you want weekly checks?",
    subscribeLink: "See the founding plan",
  },
  problem: {
    title: "The problem isn't writing code. It's knowing it still works.",
    p1: "AI tools make building apps fast. But a change can compile, pass lint and tests, and still break sign-up, login, a form or checkout.",
    p2: "For solo founders and small teams, there's no QA team to click through every journey after every change.",
    p3: "In the end, the person who finds the problem is your user.",
  },
  free: {
    title: "Start with a free check.",
    steps: [...FOUNDING_FREE_STEPS] as string[],
  },
  plan: {
    title: "Then, if it's useful: the founding plan.",
    lead: `For ${S} founding customers, until ${FOUNDING_CLOSES_LABEL.en}. You pay from the day you subscribe, and I keep checking every week until the automated product is ready.`,
    nowTitle: "From the day you subscribe, done by me",
    nowItems: [...FOUNDING_PERKS_NOW] as string[],
    launchTitle: `When ${SITE_NAME} launches, automated, same price`,
    launchItems: [...FOUNDING_PERKS_LAUNCH] as string[],
    per: "starting today",
    subscribe: "Start weekly checks",
    note: `Cancel anytime. Your first payment is refundable on request within ${R} days.`,
    notYet: `The automated product is still in development, with no launch date yet. Until it's ready, I do the checks by hand. That's why there are only ${S} spots.`,
  },
  who: {
    title: "Who it's for.",
    items: ["Solo founders", "Technical SaaS founders", "Independent developers", "Small teams", "People building with Lovable, Bolt or v0", "People who don't use a terminal or CI"],
  },
  founder: {
    photoAlt: `Valmir, founder of ${SITE_NAME}`,
    title: "Who does the checks: me.",
    p1: "I'm Valmir, a solo founder in Salvador, Brazil. I build with the same AI tools you do, and I learned the hard way that “done” doesn't always mean “working”.",
    p2: `Until ${SITE_NAME} is automated, I open your app, run your flows and tell you what broke. It doesn't scale, and that's the point: it's how I'll learn what the product needs to catch.`,
    sign: `Valmir, founder of ${SITE_NAME}`,
  },
  terms: {
    title: "The details",
    step1: (
      <>
        <strong>The first check is free.</strong> No card. You send the URL and the flows; a call is optional.
      </>
    ) as ReactNode,
    step2a: "If you subscribe:",
    step2b: ", charged today and then every month. Checks are done by hand until the automated product launches, then it's included at the same price.",
    step3: (
      <>
        <strong>Cancel anytime</strong> by email. Your first payment is refundable on request within {R} days.
      </>
    ) as ReactNode,
    full: "Full terms",
  },
  faqTitle: "Questions",
  faq: [
    { q: "Is the first check really free?", a: "Yes. No card and no call needed. Send the URL and the flow that matters most, and you get the report within 48 hours." },
    { q: "Do I need to book a call?", a: "No. Email is enough: send the URL and the flows, and I'll ask if I need a test login. If you'd rather talk it through, say so in the form and we'll book 20 minutes." },
    { q: "Can you check a preview URL instead of production?", a: "Yes. For many AI-built apps the preview deploy is the only staging there is. Tell me which URL is current; if it's protected, a share link or bypass token is enough." },
    { q: "When am I charged?", a: `Only if you subscribe to the founding plan, and then from that day, monthly. Cancel anytime; your first payment is refundable on request within ${R} days.` },
    { q: `Why only ${S} spots?`, a: `Because the weekly checks are manual until launch, and I do them myself. ${S} is how many apps I can check well every week.` },
    {
      q: "When will the automated checks be available?",
      a: (
        <>
          We&apos;re still building them, and there&apos;s no launch date yet. Founding customers get them at the same price when they launch. For public pages, something is available now: run a{" "}
          <Link href="/check">free automated check</Link>.
        </>
      ),
    },
    { q: "Does Publishub fix code?", a: "Not yet. Today it shows what broke, with steps to reproduce, and you or your agent fix it. Fixes in a chat (upload the file, get it back with only the broken part changed) are in development." },
    { q: "Does Publishub check security?", a: "Not yet. Security checks for the most common problems in AI-built apps (exposed keys, databases anyone can read, unprotected routes) are in development, only for apps whose owner verifies them. It won't be a full security audit." },
  ] as FaqItem[],
  final: {
    title: "Ship with more confidence.",
    primary: "Get my free first check",
    check: "Or run the automated check of your public pages",
  },
};

export type FoundingCopy = typeof en;

const pt: FoundingCopy = {
  meta: {
    title: "Founding Customers: a primeira verificação do seu app, grátis",
    description: `Saiba que seu cadastro quebrou antes dos seus usuários. Mande a URL do seu app e receba um relatório feito à mão, com prints, em até 48 horas, grátis. Verificação semanal para ${S} founding customers.`,
  },
  hero: {
    eyebrow: "Founding Customers · Pré-lançamento",
    title: "Saiba que seu cadastro quebrou antes dos seus usuários.",
    sub: "Me mande a URL do seu app. Eu testo à mão os fluxos que importam e te mando por e-mail um relatório com prints em até 48 horas.",
    primary: "Quero minha verificação grátis",
    zero: "Grátis. Sem cartão e sem call.",
    subscribeLead: "Já sabe que quer verificação toda semana?",
    subscribeLink: "Ver o plano de fundador",
  },
  problem: {
    title: "O problema não é escrever código. É saber se ele continua funcionando.",
    p1: "Ferramentas de IA aceleram a criação de apps. Mas uma mudança pode compilar, passar no lint e nos testes, e ainda quebrar cadastro, login, formulário ou checkout.",
    p2: "Para fundadores solo e times pequenos, não existe um time de QA para clicar em todas as jornadas depois de cada mudança.",
    p3: "No fim, quem descobre o problema é o usuário.",
  },
  free: {
    title: "Comece com uma verificação grátis.",
    steps: [...FOUNDING_FREE_STEPS_PT] as string[],
  },
  plan: {
    title: "Depois, se for útil: o plano de fundador.",
    lead: `Para ${S} founding customers, até ${FOUNDING_CLOSES_LABEL.pt}. Você paga a partir do dia em que assina, e eu continuo verificando toda semana até o produto automático ficar pronto.`,
    nowTitle: "A partir do dia em que você assina, feito por mim",
    nowItems: [...FOUNDING_PERKS_NOW_PT] as string[],
    launchTitle: `Quando a ${SITE_NAME} lançar, automático, mesmo preço`,
    launchItems: [...FOUNDING_PERKS_LAUNCH_PT] as string[],
    per: "a partir de hoje",
    subscribe: "Começar a verificação semanal",
    note: `Cancele quando quiser. A primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
    notYet: `O produto automático ainda está em desenvolvimento, sem data de lançamento. Até ele ficar pronto, eu faço as verificações à mão. Por isso são só ${S} vagas.`,
  },
  who: {
    title: "Para quem é.",
    items: ["Fundadores solo", "Fundadores técnicos de SaaS", "Devs independentes", "Times pequenos", "Quem usa Lovable, Bolt ou v0", "Quem não usa terminal nem CI"],
  },
  founder: {
    photoAlt: `Valmir, fundador da ${SITE_NAME}`,
    title: "Quem faz as verificações: eu.",
    p1: "Sou o Valmir, fundador solo em Salvador. Construo com as mesmas ferramentas de IA que você e aprendi do jeito difícil que “pronto” nem sempre quer dizer “funcionando”.",
    p2: `Até a ${SITE_NAME} ser automática, eu abro seu app, rodo seus fluxos e te conto o que quebrou. Não escala, e é de propósito: é assim que vou aprender o que o produto precisa pegar.`,
    sign: `Valmir, fundador da ${SITE_NAME}`,
  },
  terms: {
    title: "Os detalhes",
    step1: (
      <>
        <strong>A primeira verificação é grátis.</strong> Sem cartão. Você manda a URL e os fluxos; a call é opcional.
      </>
    ) as ReactNode,
    step2a: "Se você assinar:",
    step2b: ", cobrado hoje e depois todo mês. As verificações são feitas à mão até o produto automático lançar; depois, ele entra no mesmo preço.",
    step3: (
      <>
        <strong>Cancele quando quiser</strong> por e-mail. A primeira mensalidade é reembolsável a pedido em até {R} dias.
      </>
    ) as ReactNode,
    full: "Termos completos (em inglês)",
  },
  faqTitle: "Dúvidas",
  faq: [
    { q: "A primeira verificação é grátis mesmo?", a: "É. Sem cartão e sem call. Mande a URL e o fluxo que mais importa, e o relatório chega em até 48 horas." },
    { q: "Preciso marcar uma call?", a: "Não. E-mail basta: mande a URL e os fluxos, e eu peço um login de teste se precisar. Se preferir conversar, diga no formulário e marcamos 20 minutos." },
    { q: "Dá para verificar uma URL de preview em vez da produção?", a: "Dá. Para muitos apps feitos com IA, o preview é o único staging que existe. Me diga qual URL está valendo; se ela for protegida, um link de compartilhamento ou token de acesso basta." },
    { q: "Quando eu sou cobrado?", a: `Só se você assinar o plano de fundador, e aí a partir desse dia, todo mês. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.` },
    { q: `Por que só ${S} vagas?`, a: `Porque as verificações semanais são manuais até o lançamento, e sou eu que faço. ${S} é quantos apps consigo verificar bem toda semana.` },
    {
      q: "Quando a verificação automática estará disponível?",
      a: (
        <>
          Ainda estamos construindo, e não há data de lançamento. Founding customers recebem no mesmo preço quando lançar. Para as páginas públicas, já existe algo hoje: faça um{" "}
          <Link href="/pt/check">teste automático grátis</Link>.
        </>
      ),
    },
    { q: "A Publishub corrige código?", a: "Ainda não. Hoje ela mostra o que quebrou, com os passos para reproduzir, e quem corrige é você ou seu agente. A correção no chat (você envia o arquivo e recebe ele de volta só com a parte quebrada alterada) está em desenvolvimento." },
    { q: "A Publishub verifica segurança?", a: "Ainda não. A verificação dos problemas de segurança mais comuns em apps feitos com IA (chaves expostas, banco que qualquer pessoa lê, rotas sem proteção) está em desenvolvimento, só para apps verificados pelo dono. Não vai ser uma auditoria completa de segurança." },
  ],
  final: {
    title: "Publique com mais confiança.",
    primary: "Quero minha verificação grátis",
    check: "Ou faça o teste automático das suas páginas públicas",
  },
};

export const FOUNDING_COPY: Record<Locale, FoundingCopy> = { en, pt };
