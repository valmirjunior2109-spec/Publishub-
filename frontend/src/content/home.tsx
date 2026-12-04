import Link from "next/link";
import type { ReactNode } from "react";
import type { FaqItem } from "@/components/FaqList";
import { FOUNDING_PERKS_LAUNCH, FOUNDING_PERKS_LAUNCH_PT, FOUNDING_PERKS_NOW, FOUNDING_PERKS_NOW_PT, FOUNDING_TERMS, STILLWORKS_URL } from "@/lib/founding";
import type { Locale } from "@/lib/i18n";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

/**
 * Os textos da home nos dois idiomas. A estrutura (seções, ícones, componentes) fica em components/home/HomePage.tsx;
 * aqui só o que se lê. O português não é tradução palavra por palavra: é o mesmo argumento, escrito para quem lê em português.
 *
 * Regra de honestidade: hoje existe o teste grátis (/check, páginas públicas, só leitura), a lista de espera, o plano
 * Founding (verificação manual feita pelo fundador) e o stillworks. Jornadas automáticas com login, verificação contínua, comparação entre versões e alertas estão em
 * desenvolvimento, e o texto sempre diz isso. O mesmo vale para o que vem com a nova proposta (docs/produto/proposta-de-valor-e-mvp.md):
 * verificação de segurança, acesso sem login (paga e recebe uma chave) e correção no chat. Nada disso existe ainda: a seção "next" diz "em desenvolvimento".
 */

const R = FOUNDING_TERMS.refundDays;

const en = {
  meta: {
    title: "Don't let your next bug be found by a user",
    description:
      "Publishub is an independent check for apps built with AI: does it still work, and is it exposing your users' data? Check your app's public pages free today; security checks and fixes in a chat are in development.",
  },
  hero: {
    context: "Pre-launch. The free check is available now.",
    // as duas etiquetas acima do h1 (roxa e amarela)
    tags: ["Pre-launch", "Free check available now"],
    h1: "Don't let your next bug be found by a user.",
    // o trecho do h1 que ganha o marca-texto amarelo
    h1Mark: "found by a user.",
    sub: "Publishub is being built to check two things in your AI-built app: that sign-up, login and checkout still work, and that it isn't exposing your users' data. Then it helps you fix only the part that's broken.",
    check: "Check my app free",
    founding: "Get a free manual check",
    stillworks: "See stillworks on GitHub",
    waitlistLead: "Or just follow the launch: join the free waitlist.",
    waitlistSubmit: "Join the waitlist",
    builtBy: "Built in public by",
    builtByAfter: ", a solo founder who reads every reply.",
    builtFor: "For apps built with",
  },
  problem: {
    eyebrow: "The problem",
    title: "Building an app with AI got easy. Knowing it still works didn't.",
    p1: "Tools like Claude Code, Cursor, Lovable, Bolt and v0 make building software fast. But a change can compile, pass lint and tests, and still break sign-up, login, a form or checkout.",
    p2: "And the AI often skips what you can't see on screen: a secret key shipped to the browser, a database anyone can read. Whoever decides if the change worked is usually the same agent that wrote it. And it always says “done”.",
    p3: "In the end, the person who finds the problem is your user.",
    label: "A night you might recognize",
    timeline: [
      { time: "11:48 PM", text: "You ask for one small change." },
      { time: "11:52 PM", text: "The AI says: “Done. Everything works.”" },
      { time: "11:52 PM", text: "You deploy." },
      { time: "8:15 AM", text: "A user writes: “I tried to sign up three times. Nothing happens.”" },
    ],
    check: "Check my app free",
  },
  how: {
    eyebrow: "How it works",
    title: "An independent check, done from outside the agent.",
    steps: [
      { title: "Paste your app's URL", text: "Any public address, from any AI tool or host." },
      { title: "We open your public pages in a real browser", text: "Desktop and phone, the way a visitor would." },
      { title: "We list what's broken", text: "Crashes, failed requests and broken pages." },
      { title: "You get a clear report", text: "Each problem with the page it happened on and the evidence." },
      { title: "Hand it to your agent", text: "Copy the report into Claude Code, Cursor or another agent to investigate." },
    ],
    today: "Available now: Publishub Check, the free check of your public pages, read-only (it never logs in or submits forms), and Publishub Monitor, a daily check of those pages that emails you only when something new breaks (beta, turned on from the report).",
    planned: "In development: checks of sign-up, login and checkout, security checks and fixes in a chat (see below).",
  },
  next: {
    eyebrow: "What's coming",
    badge: "In development",
    title: "Does it work? Is it safe? And then, the fix.",
    sub: "The full Publishub answers two questions about your app and helps you fix what it finds. No account, no password: you pay, get an access key and use it.",
    pillars: [
      { title: "Does it work?", text: "Sign-up, login, checkout and the pages that matter, in a real browser, compared with the last version that worked." },
      { title: "Is it safe?", text: "The holes AI-built apps leave most often: secret keys in the browser code, databases anyone can read, admin routes without a login, files that should never be public." },
    ],
    flowTitle: "How it will work",
    flow: [
      { title: "Pick a plan and pay", text: "Pix or card. No sign-up." },
      { title: "Get your access key", text: "Shown once. It's your only login, so keep it safe." },
      { title: "Paste your app's link", text: "And prove it's yours with a DNS record or a file. We only test apps their owners verify." },
      { title: "Get the report", text: "What broke and what's exposed, with the evidence." },
      { title: "Fix it in the chat", text: "Upload the file with the problem and get it back fixed. Only the broken part changes, and you see every change before you apply it." },
      { title: "Check again", text: "Publishub runs again and shows what's fixed and whether anything new broke." },
    ],
    notes: [
      "Your code is deleted after the conversation and never used to train AI.",
      "It finds the most common problems in AI-built apps. It's not a full security audit, and nobody can promise 100% security.",
    ],
  },
  proof: {
    eyebrow: "What you get",
    title: "A problem found before your user is worth more than a pretty dashboard.",
    sample: "Illustrative example",
    found: "We found 2 possible problems",
    tiles: ["Crashes", "Failed requests", "Broken pages"],
    rows: [
      { kind: "Failed request", title: "A request failed (HTTP 500)", route: "/api/plans" },
      { kind: "Broken page", title: "A page shows “not found”", route: "/dashboard" },
    ],
    agent: "Copy the report into your AI agent and investigate the root cause.",
    check: "Check my app free",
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
  founding: {
    eyebrow: "Founding Customers",
    title: "Know your sign-up broke before your users do.",
    sub: "Send me your app's URL. I'll test the flows that matter by hand and email you a report with screenshots within 48 hours. Free.",
    badge: "Pre-launch",
    today: "First check free",
    per: "if you want weekly checks",
    perksTitle: "The founding plan, from the day you subscribe, done by me:",
    perks: [...FOUNDING_PERKS_NOW] as string[],
    launchTitle: `When ${SITE_NAME} launches, automated:`,
    launchPerks: [...FOUNDING_PERKS_LAUNCH] as string[],
    zero: "The first check is free: no card, no call needed.",
    notYet: `The automated product is still in development, with no launch date yet. Until then, I do the checks by hand, so there are only ${FOUNDING_TERMS.spots} founding spots.`,
    howTitle: "How it works",
    step1: (
      <>
        <strong>Free first check:</strong> send the URL and the flows that matter. You get a report with screenshots within 48 hours.
      </>
    ) as ReactNode,
    step2: (
      <>
        <strong>If it&apos;s useful:</strong> subscribe to the founding plan and I keep checking every week, by hand, until the automated product launches.
      </>
    ) as ReactNode,
    step3a: "The founding plan:",
    step3b: `, charged from the day you subscribe. Cancel anytime; your first payment is refundable on request within ${R} days.`,
    reserve: "Get my free first check",
    details: "Everything about Founding Customers",
    secure: "Secure payments by Stripe. Cancel anytime by emailing",
    terms: "Full terms",
  },
  stillworks: {
    eyebrow: "stillworks · the open-source engine",
    title: "Rather run it in your own environment?",
    p1: "stillworks is the open-source engine behind Publishub. It runs the same journeys in a real browser, but you run and maintain it yourself, in the terminal or through Claude Code and Cursor.",
    p2: "Publishub is for people who don't want to maintain that alone, or don't use a terminal at all.",
    cta: "See stillworks on GitHub",
  },
  feedback: {
    eyebrow: "Tell us what you think",
    title: "Would you trust this with your app?",
    sub: "Read-only by default, dry-run side effects and the “who can see what” check all started as someone's comment.",
    body: "Tell us what's missing, what you'd change, or why it's not for you. It goes straight to the founder, and it shapes what we build next.",
  },
  faqTitle: "Questions",
  faq: [
    {
      q: "Does Publishub replace automated tests?",
      a: "No. It's an external, independent layer of verification that shows what broke and, once fixes in the chat launch, helps you fix it.",
    },
    {
      q: "Will Publishub check my app's security?",
      a: "That's in development. It will look for the problems AI-built apps have most often (exposed keys, databases anyone can read, unprotected routes), read-only and only on apps whose owner proves they own them. It's not a full security audit. Today's free check doesn't test security.",
    },
    {
      q: "Will Publishub fix my code?",
      a: "That's in development: you upload the file with the problem in a chat and get it back fixed, with only the broken part changed and every change shown before you apply it. Publishub never touches your repository, server or database. Today, the report is something you hand to your own agent.",
    },
    {
      q: "Will I need an account?",
      a: "No. The plan: pick a plan, pay (Pix or card) and get an access key. The key is your access, with no password. Email is optional, only if you want alerts. Today's founding plan is a Stripe subscription.",
    },
    {
      q: "What happens to the code I upload?",
      a: "The plan: it lives only for the conversation and is deleted after it, and it's never used to train AI. If the file has a secret key in it, Publishub warns you and tells you to replace it.",
    },
    {
      q: "Does /check test flows behind a login?",
      a: (
        <>
          Not yet. Today the <Link href="/check">free check</Link> only opens public pages, and it&apos;s read-only: it never logs in and never submits forms.
        </>
      ),
    },
    {
      q: "When will continuous checks be available?",
      a: "For public pages, now: after a free check, turn on the daily check from your report and you'll get an email only when something new breaks (beta). Continuous checks of sign-up, login and checkout are still in development, with no launch date yet; join the waitlist to follow it.",
    },
    {
      q: "What does a Founding Customer pay?",
      a: `The first check is free, with no card. If you want weekly checks after that, the founding plan is charged from the day you subscribe, monthly. Cancel anytime; your first payment is refundable on request within ${R} days. When the automated product launches, it's included at the same price.`,
    },
    {
      q: "Will it touch my production database?",
      a: "The plan: on your live app it's read-only by default. It walks each flow and stops before the final submit. Writing is opt-in, flow by flow, with tagged test accounts, dry-run side effects (email, webhooks, payments) and a log of every write.",
    },
    {
      q: "What's the difference between stillworks and Publishub?",
      a: (
        <>
          <a href={STILLWORKS_URL}>stillworks</a> is free and open source (MIT): you write the journeys and run them yourself, from your terminal, your agent or CI. Publishub, in development, is the
          hosted version: your flows set up with you, checked for you, without a terminal or CI.
        </>
      ),
    },
  ] as FaqItem[],
  final: {
    title: "Ship with more confidence.",
    text: "Check your app's public pages now. Then get a free manual check of the flows that can't break.",
    check: "Check my app free",
    founding: "Get a free manual check",
    waitlistTitle: "Just want to follow the launch?",
    waitlistText: "Join the free waitlist. Only launch emails, unsubscribe anytime.",
    submit: "Join the waitlist",
  },
};

export type HomeCopy = typeof en;

const pt: HomeCopy = {
  meta: {
    title: "Não deixe o próximo bug ser descoberto pelo seu usuário",
    description:
      "A Publishub é uma verificação independente para apps criados com IA: ele continua funcionando, e está expondo os dados dos seus usuários? Teste grátis as páginas públicas do seu app hoje; a verificação de segurança e a correção no chat estão em desenvolvimento.",
  },
  hero: {
    context: "Pré-lançamento. O teste gratuito já está disponível.",
    tags: ["Pré-lançamento", "Teste grátis disponível"],
    h1: "Não deixe o próximo bug ser descoberto pelo seu usuário.",
    h1Mark: "descoberto pelo seu usuário.",
    sub: "A Publishub está sendo construída para verificar duas coisas no seu app feito com IA: se cadastro, login e checkout continuam funcionando, e se ele está expondo os dados dos seus usuários. Depois, ela ajuda a corrigir só a parte que quebrou.",
    check: "Testar meu app grátis",
    founding: "Pedir verificação manual grátis",
    stillworks: "Ver o stillworks no GitHub",
    waitlistLead: "Ou só acompanhe o lançamento: entre na waitlist grátis.",
    waitlistSubmit: "Entrar na waitlist",
    builtBy: "Construído em público por",
    builtByAfter: ", um fundador solo que lê cada resposta.",
    builtFor: "Para apps feitos com",
  },
  problem: {
    eyebrow: "O problema",
    title: "Criar um app com IA ficou fácil. Saber se ele continua funcionando não.",
    p1: "Ferramentas como Claude Code, Cursor, Lovable, Bolt e v0 aceleram a criação de software. Mas uma mudança pode compilar, passar no lint e nos testes, e ainda quebrar o cadastro, o login, um formulário ou o checkout.",
    p2: "E a IA costuma pular o que não aparece na tela: uma chave secreta enviada para o navegador, um banco que qualquer pessoa consegue ler. Quem decide se a mudança funcionou costuma ser o mesmo agente que a escreveu. E ele sempre diz “pronto”.",
    p3: "No fim, quem descobre o problema é o usuário.",
    label: "Uma noite que você talvez conheça",
    timeline: [
      { time: "23:48", text: "Você pede uma mudança pequena." },
      { time: "23:52", text: "A IA diz: “Done. Everything works.”" },
      { time: "23:52", text: "Você publica." },
      { time: "08:15", text: "Um usuário escreve: “Tentei me cadastrar três vezes. Não acontece nada.”" },
    ],
    check: "Testar meu app grátis",
  },
  how: {
    eyebrow: "Como funciona",
    title: "Uma verificação independente, feita de fora do agente.",
    steps: [
      { title: "Você cola a URL do seu app", text: "Qualquer endereço público, de qualquer ferramenta de IA ou hospedagem." },
      { title: "A Publishub abre as páginas públicas num navegador real", text: "No desktop e no celular, como um visitante faria." },
      { title: "Ela lista o que está quebrado", text: "Crashes, requisições que falham e páginas quebradas." },
      { title: "Você recebe um relatório claro", text: "Cada problema com a página onde aconteceu e a evidência." },
      { title: "Seu agente investiga", text: "Copie o relatório para o Claude Code, o Cursor ou outro agente investigar." },
    ],
    today: "Disponível hoje: o Publishub Check, o teste grátis das páginas públicas, somente leitura (nunca faz login nem envia formulários), e o Publishub Monitor, a verificação diária dessas páginas, com e-mail só quando algo novo quebrar (beta, ligado pelo relatório).",
    planned: "Em desenvolvimento: a verificação de cadastro, login e checkout, a verificação de segurança e a correção no chat (veja abaixo).",
  },
  next: {
    eyebrow: "O que vem aí",
    badge: "Em desenvolvimento",
    title: "Funciona? Está seguro? E depois, a correção.",
    sub: "A Publishub completa responde duas perguntas sobre o seu app e ajuda a corrigir o que encontrar. Sem conta e sem senha: você paga, recebe uma chave de acesso e usa.",
    pillars: [
      { title: "Funciona?", text: "Cadastro, login, checkout e as páginas que importam, num navegador real, comparados com a última versão que funcionava." },
      { title: "Está seguro?", text: "As falhas que apps feitos com IA mais deixam: chave secreta no código do navegador, banco que qualquer pessoa lê, rota de admin sem login, arquivos que nunca deviam ser públicos." },
    ],
    flowTitle: "Como vai funcionar",
    flow: [
      { title: "Escolha o plano e pague", text: "Pix ou cartão. Sem cadastro." },
      { title: "Receba sua chave de acesso", text: "Mostrada uma vez. Ela é o seu único acesso, então guarde bem." },
      { title: "Cole o link do seu app", text: "E prove que ele é seu com um registro no DNS ou um arquivo. Só testamos apps verificados pelo dono." },
      { title: "Receba o relatório", text: "O que quebrou e o que está exposto, com a evidência." },
      { title: "Corrija no chat", text: "Envie o arquivo com o problema e receba ele corrigido. Só a parte quebrada muda, e você vê cada mudança antes de aplicar." },
      { title: "Teste de novo", text: "A Publishub roda outra vez e mostra o que foi corrigido e se algo novo quebrou." },
    ],
    notes: [
      "Seu código é apagado depois da conversa e nunca é usado para treinar IA.",
      "Ela encontra os problemas mais comuns de apps feitos com IA. Não é uma auditoria completa de segurança, e ninguém pode prometer 100% de segurança.",
    ],
  },
  proof: {
    eyebrow: "O que você recebe",
    title: "Um problema encontrado antes do usuário vale mais que um dashboard bonito.",
    sample: "Exemplo ilustrativo",
    found: "Encontramos 2 possíveis problemas",
    tiles: ["Crashes", "Requisições com falha", "Páginas quebradas"],
    rows: [
      { kind: "Requisição com falha", title: "Uma requisição falhou (HTTP 500)", route: "/api/planos" },
      { kind: "Página quebrada", title: "Uma página mostra “não encontrado”", route: "/painel" },
    ],
    agent: "Copie o relatório para o seu agente de IA e investigue a causa raiz.",
    check: "Testar meu app grátis",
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
  founding: {
    eyebrow: "Founding Customers",
    title: "Saiba que seu cadastro quebrou antes dos seus usuários.",
    sub: "Me mande a URL do seu app. Eu testo à mão os fluxos que importam e te mando por e-mail um relatório com prints em até 48 horas. Grátis.",
    badge: "Pré-lançamento",
    today: "1ª verificação grátis",
    per: "se quiser verificação semanal",
    perksTitle: "O plano de fundador, a partir do dia em que você assina, feito por mim:",
    perks: [...FOUNDING_PERKS_NOW_PT] as string[],
    launchTitle: `Quando a ${SITE_NAME} lançar, automático:`,
    launchPerks: [...FOUNDING_PERKS_LAUNCH_PT] as string[],
    zero: "A primeira verificação é grátis: sem cartão e sem call.",
    notYet: `O produto automático ainda está em desenvolvimento, sem data de lançamento. Até lá, eu faço as verificações à mão, por isso são só ${FOUNDING_TERMS.spots} vagas de fundador.`,
    howTitle: "Como funciona",
    step1: (
      <>
        <strong>Primeira verificação grátis:</strong> mande a URL e os fluxos que importam. Você recebe um relatório com prints em até 48 horas.
      </>
    ) as ReactNode,
    step2: (
      <>
        <strong>Se for útil:</strong> assine o plano de fundador e eu continuo verificando toda semana, à mão, até o produto automático lançar.
      </>
    ) as ReactNode,
    step3a: "O plano de fundador:",
    step3b: `, cobrado a partir do dia em que você assina. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias.`,
    reserve: "Quero minha verificação grátis",
    details: "Tudo sobre Founding Customers",
    secure: "Pagamento seguro pelo Stripe. Cancele quando quiser pelo e-mail",
    terms: "Termos completos (em inglês)",
  },
  stillworks: {
    eyebrow: "stillworks · o motor open source",
    title: "Prefere rodar no seu próprio ambiente?",
    p1: "O stillworks é o motor open source da Publishub. Ele roda as mesmas jornadas num navegador real, mas quem roda e mantém é o próprio dev, no terminal ou pelo Claude Code e Cursor.",
    p2: "A Publishub é para quem não quer manter isso sozinho, ou nem usa terminal.",
    cta: "Ver o stillworks no GitHub",
  },
  feedback: {
    eyebrow: "Diga o que você acha",
    title: "Você confiaria isso ao seu app?",
    sub: "Só leitura por padrão, efeitos colaterais em modo de teste e a verificação de “quem vê o quê” começaram como o comentário de alguém.",
    body: "Diga o que está faltando, o que você mudaria ou por que não é para você. Vai direto para o fundador e decide o que construímos a seguir.",
  },
  faqTitle: "Dúvidas",
  faq: [
    {
      q: "A Publishub substitui testes automatizados?",
      a: "Não. Ela é uma camada de verificação externa e independente, que mostra o que quebrou e, quando a correção no chat lançar, ajuda a corrigir.",
    },
    {
      q: "A Publishub vai verificar a segurança do meu app?",
      a: "Está em desenvolvimento. Ela vai procurar os problemas mais comuns de apps feitos com IA (chaves expostas, banco que qualquer pessoa lê, rotas sem proteção), só com leitura e só em apps cujo dono prove que é dono. Não é uma auditoria completa de segurança. O teste grátis de hoje não verifica segurança.",
    },
    {
      q: "A Publishub vai corrigir meu código?",
      a: "Está em desenvolvimento: você envia o arquivo com o problema num chat e recebe ele corrigido, só com a parte quebrada alterada e cada mudança mostrada antes de você aplicar. A Publishub nunca mexe no seu repositório, servidor ou banco. Hoje, o relatório é algo que você entrega ao seu próprio agente.",
    },
    {
      q: "Vou precisar criar uma conta?",
      a: "Não. O plano: você escolhe o plano, paga (Pix ou cartão) e recebe uma chave de acesso. A chave é o seu acesso, sem senha. O e-mail é opcional, só se quiser receber alertas. Hoje, o plano de fundador é uma assinatura pelo Stripe.",
    },
    {
      q: "O que acontece com o código que eu enviar?",
      a: "O plano: ele existe só durante a conversa e é apagado depois, e nunca é usado para treinar IA. Se o arquivo tiver uma chave secreta, a Publishub avisa e recomenda trocar a chave.",
    },
    {
      q: "O /check testa fluxos com login?",
      a: (
        <>
          Ainda não. Hoje o <Link href="/pt/check">teste grátis</Link> abre só páginas públicas e é somente leitura: nunca faz login nem envia formulários.
        </>
      ),
    },
    {
      q: "Quando a verificação contínua estará disponível?",
      a: "Para as páginas públicas, já: depois de um teste grátis, ligue a verificação diária no relatório e receba e-mail só quando algo novo quebrar (beta). A verificação contínua de cadastro, login e checkout ainda está em desenvolvimento, sem data de lançamento; entre na waitlist para acompanhar.",
    },
    {
      q: "Quanto paga um Founding Customer?",
      a: `A primeira verificação é grátis, sem cartão. Se quiser verificação semanal depois, o plano de fundador é cobrado a partir do dia em que você assina, todo mês. Cancele quando quiser; a primeira mensalidade é reembolsável a pedido em até ${R} dias. Quando o produto automático lançar, ele entra no mesmo preço.`,
    },
    {
      q: "Ela vai mexer no meu banco de dados em produção?",
      a: "O plano: no app em produção, só leitura por padrão. Ela percorre cada fluxo e para antes do envio final. Escrever é opcional, fluxo por fluxo, com contas de teste marcadas, efeitos colaterais (e-mail, webhooks, pagamentos) em modo de teste e um registro de cada escrita.",
    },
    {
      q: "Qual a diferença entre o stillworks e a Publishub?",
      a: (
        <>
          O <a href={STILLWORKS_URL}>stillworks</a> é grátis e open source (MIT): você escreve as jornadas e roda sozinho, no terminal, pelo agente ou no CI. A Publishub, em desenvolvimento, é a versão
          hospedada: seus fluxos configurados com você e verificados para você, sem terminal nem CI.
        </>
      ),
    },
  ] as FaqItem[],
  final: {
    title: "Publique com mais confiança.",
    text: "Teste as páginas públicas do seu app agora. Depois, peça uma verificação manual grátis dos fluxos que não podem quebrar.",
    check: "Testar meu app grátis",
    founding: "Pedir verificação manual grátis",
    waitlistTitle: "Só quer acompanhar o lançamento?",
    waitlistText: "Entre na waitlist grátis. Só e-mails sobre o lançamento, saia quando quiser.",
    submit: "Entrar na waitlist",
  },
};

export const HOME_COPY: Record<Locale, HomeCopy> = { en, pt };
