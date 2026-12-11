import Link from "next/link";
import type { ReactNode } from "react";
import type { FaqItem } from "@/components/FaqList";
import { FOUNDING_HOW_STEPS, FOUNDING_HOW_STEPS_PT, FOUNDING_PERKS_LAUNCH, FOUNDING_PERKS_LAUNCH_PT, FOUNDING_PERKS_NOW, FOUNDING_PERKS_NOW_PT, FOUNDING_TERMS } from "@/lib/founding";
import type { Locale } from "@/lib/i18n";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

/**
 * Os textos da página do Founding Customers (/founding e /pt/founding). Desde dezembro de 2026 a validação é só
 * por cliente pagante: não há verificação grátis nem lista de espera.
 *   1. a pessoa assina (cobrada no dia; a primeira mensalidade é reembolsável a pedido);
 *   2. em até 48 horas o fundador combina os fluxos por e-mail e faz as verificações à mão, toda semana;
 *   3. o produto automático entra na mesma assinatura quando lançar, sem mudar o preço.
 * O produto automático ainda não existe e não tem data: a página diz isso, sem esconder.
 */

const R = FOUNDING_TERMS.refundDays;
const S = FOUNDING_TERMS.spots;

const en = {
  meta: {
    title: "Founding Customers: your critical flows checked by hand, every week",
    description: `Know your sign-up broke before your users do. Your sign-up, login and checkout tested by hand every week, with a report and screenshots. ${S} founding spots.`,
  },
  hero: {
    eyebrow: "Founding Customers · Pre-launch",
    title: "Know your sign-up broke before your users do.",
    sub: "I test the flows that matter (sign-up, login, checkout) by hand every week and email you a report with screenshots when something breaks.",
    primary: "Start weekly checks",
    terms: ` starting today. Cancel anytime; your first payment is refundable on request within ${R} days.`,
    subscribeLead: "Want to see what's included first?",
    subscribeLink: "See the founding plan",
  },
  problem: {
    title: "The problem isn't writing code. It's knowing it still works.",
    p1: "AI tools make building apps fast. But a change can compile, pass lint and tests, and still break sign-up, login, a form or checkout.",
    p2: "For solo founders and small teams, there's no QA team to click through every journey after every change.",
    p3: "In the end, the person who finds the problem is your user.",
  },
  how: {
    title: "How it works.",
    steps: [...FOUNDING_HOW_STEPS] as string[],
    questionsTitle: "Questions before you subscribe?",
    questionsText: "Email me. I'll tell you honestly whether the plan fits your app.",
    email: SUPPORT_EMAIL,
  },
  plan: {
    title: "The founding plan.",
    lead: `For ${S} founding customers. You pay from the day you subscribe, and I keep checking every week until the automated product is ready.`,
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
        <strong>Within 48 hours of subscribing</strong>, I email you to set up your flows: the URL, the flows that matter and a test login if needed. A call is optional.
      </>
    ) as ReactNode,
    step2a: "The plan:",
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
    { q: "Is there a free trial?", a: `No. Your first payment is refundable on request within ${R} days, so you can try it without risk. For a free look at your public pages, run the automated check.` },
    { q: "Do I need to book a call?", a: "No. Email is enough: after you subscribe, I'll ask for the URL, the flows and a test login if I need one. If you'd rather talk it through, reply and we'll book 20 minutes." },
    { q: "Can you check a preview URL instead of production?", a: "Yes. For many AI-built apps the preview deploy is the only staging there is. Tell me which URL is current; if it's protected, a share link or bypass token is enough." },
    { q: "When am I charged?", a: `On the day you subscribe, then monthly. Cancel anytime; your first payment is refundable on request within ${R} days.` },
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
    { q: "Does Publishub fix code?", a: "Not yet. Today it shows what broke, with steps to reproduce, and you or your agent fix it. Fixes in a chat (upload the file, get it back with only the broken part changed) are on the roadmap." },
    { q: "Does Publishub check security?", a: "Not yet. Security checks for the most common problems in AI-built apps (exposed keys, databases anyone can read, unprotected routes) are in development, only for apps whose owner verifies them. It won't be a full security audit." },
  ] as FaqItem[],
  final: {
    title: "Ship with more confidence.",
    primary: "Start weekly checks",
    check: "Or run the automated check of your public pages",
  },
};

export type FoundingCopy = typeof en;

const pt: FoundingCopy = {
  meta: {
    title: "Founding Customers: seus fluxos críticos verificados à mão, toda semana",
    description: `Saiba que seu cadastro quebrou antes dos seus usuários. Cadastro, login e checkout testados à mão toda semana, com relatório e prints. ${S} vagas de fundador.`,
  },
  hero: {
    eyebrow: "Founding Customers · Pré-lançamento",
    title: "Saiba que seu cadastro quebrou antes dos seus usuários.",
    sub: "Eu testo à mão, toda semana, os fluxos que importam (cadastro, login, checkout) e te mando um relatório com prints quando algo quebra.",
    primary: "Começar a verificação semanal",
    terms: ` a partir de hoje. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
    subscribeLead: "Quer ver o que está incluído antes?",
    subscribeLink: "Ver o plano de fundador",
  },
  problem: {
    title: "O problema não é escrever código. É saber se ele continua funcionando.",
    p1: "Ferramentas de IA aceleram a criação de apps. Mas uma mudança pode compilar, passar no lint e nos testes, e ainda quebrar cadastro, login, formulário ou checkout.",
    p2: "Para fundadores solo e times pequenos, não existe um time de QA para clicar em todas as jornadas depois de cada mudança.",
    p3: "No fim, quem descobre o problema é o usuário.",
  },
  how: {
    title: "Como funciona.",
    steps: [...FOUNDING_HOW_STEPS_PT] as string[],
    questionsTitle: "Dúvidas antes de assinar?",
    questionsText: "Me mande um e-mail. Eu digo com sinceridade se o plano serve para o seu app.",
    email: SUPPORT_EMAIL,
  },
  plan: {
    title: "O plano de fundador.",
    lead: `Para ${S} founding customers. Você paga a partir do dia em que assina, e eu continuo verificando toda semana até o produto automático ficar pronto.`,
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
        <strong>Em até 48 horas depois de assinar</strong>, eu te mando um e-mail para combinar seus fluxos: a URL, os fluxos que importam e um login de teste, se precisar. A call é opcional.
      </>
    ) as ReactNode,
    step2a: "O plano:",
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
    { q: "Tem período grátis?", a: `Não. A primeira mensalidade é reembolsável a pedido em até ${R} dias, então dá para experimentar sem risco. Para olhar suas páginas públicas de graça, faça o teste automático.` },
    { q: "Preciso marcar uma call?", a: "Não. E-mail basta: depois que você assina, eu peço a URL, os fluxos e um login de teste, se precisar. Se preferir conversar, responda e marcamos 20 minutos." },
    { q: "Dá para verificar uma URL de preview em vez da produção?", a: "Dá. Para muitos apps feitos com IA, o preview é o único staging que existe. Me diga qual URL está valendo; se ela for protegida, um link de compartilhamento ou token de acesso basta." },
    { q: "Quando eu sou cobrado?", a: `No dia em que você assina, e depois todo mês. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.` },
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
    { q: "A Publishub corrige código?", a: "Ainda não. Hoje ela mostra o que quebrou, com os passos para reproduzir, e quem corrige é você ou seu agente. A correção no chat (você envia o arquivo e recebe ele de volta só com a parte quebrada alterada) está no roadmap." },
    { q: "A Publishub verifica segurança?", a: "Ainda não. A verificação dos problemas de segurança mais comuns em apps feitos com IA (chaves expostas, banco que qualquer pessoa lê, rotas sem proteção) está em desenvolvimento, só para apps verificados pelo dono. Não vai ser uma auditoria completa de segurança." },
  ],
  final: {
    title: "Publique com mais confiança.",
    primary: "Começar a verificação semanal",
    check: "Ou faça o teste automático das suas páginas públicas",
  },
};

export const FOUNDING_COPY: Record<Locale, FoundingCopy> = { en, pt };
