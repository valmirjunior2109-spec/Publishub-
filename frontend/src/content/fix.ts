import { FIX_TERMS } from "@/lib/fix";
import { SUPPORT_EMAIL } from "@/lib/site";

/**
 * O texto da página /fix (Publishub Fix) nos dois idiomas. O preço não fica aqui: vem de lib/fix.ts (formatFixPrice).
 * Voz: o fundador falando na primeira pessoa, direto, sem prometer o que um conserto à mão não garante.
 */
export const FIX_COPY = {
  en: {
    meta: {
      title: "Your AI-built app broke in production? I'll fix it",
      description: `Blank screen after deploy, login or checkout broken, works locally but not live. Send me what broke: fixed within ${FIX_TERMS.hours} hours for a fixed price, or a full refund.`,
    },
    hero: {
      eyebrow: "Publishub Fix",
      title: "Your AI-built app broke in production? I'll fix it.",
      sub: `Built with Lovable, Bolt, v0, Cursor or Claude Code, and now something that worked doesn't. Tell me what broke. I fix it within ${FIX_TERMS.hours} hours, for a fixed price.`,
      priceNote: ` per problem · fixed within ${FIX_TERMS.hours} hours · full refund if I can't fix it`,
    },
    form: {
      title: "What broke?",
      email: "Your email",
      emailPlaceholder: "you@company.com",
      url: "Your app's URL",
      urlPlaceholder: "myapp.vercel.app",
      platform: "Built with",
      platformNone: "Choose (optional)",
      problem: "What's broken",
      problemPlaceholder: "e.g. Google login works on localhost but shows redirect_uri_mismatch on the live site. Started after I asked Cursor to add a settings page.",
      problemHint: "What you expected, what happens instead, and when it started. Error messages help.",
      submit: "Pay and get it fixed",
      busy: "Opening secure checkout…",
      after: "You'll pay on Stripe's secure checkout. Then I email you within a few hours.",
      needUrl: "Enter your app's URL, like myapp.vercel.app.",
      needEmail: "Enter a valid email address, like you@company.com.",
      needProblem: "Tell me what's broken in a sentence or two.",
      error: "Checkout is unavailable right now. Please try again in a moment.",
    },
    fixes: {
      title: "What I fix",
      items: [
        "Blank white screen after deploying",
        "Works on localhost, broken in production",
        "Google or email login broken on the live site",
        "Stripe checkout or webhooks failing in live mode",
        "Supabase sign-up, data or RLS errors after a change",
        "A page, button or form the AI broke while changing something else",
      ],
      not: "Not a fit: building new features, redesigns or full rewrites. If your problem turns out to be one of those, I tell you before doing anything and refund you.",
    },
    how: {
      title: "How it works",
      steps: [
        "You pay and describe what broke. I read it within a few hours.",
        "I reproduce it on your live app and ask for the access I need: usually an invite to your repo or project. Never your passwords.",
        `Within ${FIX_TERMS.hours} hours: the fix, as a pull request or exact steps, plus what caused it so your AI tool doesn't break it again.`,
      ],
    },
    guarantee: {
      title: "If I can't fix it, you pay nothing",
      text: `One order covers ${FIX_TERMS.problems === 1 ? "one problem" : `${FIX_TERMS.problems} problems`}. If I can't fix it within ${FIX_TERMS.hours} hours, or it's not a fit, you get a full refund. No forms, just reply to my email.`,
    },
    founder: {
      title: "Who fixes it",
      text: "I'm Valmir, the founder of Publishub. I build with the same AI tools you do, and I've written guides on the problems they leave behind in production. You talk to me, not a ticket queue.",
      photoAlt: "Valmir, founder of Publishub",
    },
    faq: [
      { q: "What access do you need?", a: "Usually an invite to your GitHub repo, or to your Lovable/Bolt project. For Supabase, Stripe or Vercel settings, I either walk you through the change or ask for a temporary collaborator invite. I never ask for passwords." },
      { q: "What if it's more than one problem?", a: "One order covers one problem. If I find more, I tell you what they are and you decide. Nothing is charged without you paying for it." },
      { q: "Is my code safe?", a: "I only touch what the fix needs, I don't keep copies of your code after the job, and you can remove my access the moment it's done." },
      { q: "How do I get a refund?", a: `Reply to my email or write to ${SUPPORT_EMAIL}. If I didn't fix it, you get the full amount back.` },
    ],
    faqTitle: "Questions",
    check: "Not sure what's broken? Run the free check first",
  },
  pt: {
    meta: {
      title: "Seu app feito com IA quebrou em produção? Eu conserto",
      description: `Tela branca depois do deploy, login ou checkout quebrado, funciona local e não em produção. Me conte o que quebrou: consertado em até ${FIX_TERMS.hours} horas por preço fixo, ou devolvo tudo.`,
    },
    hero: {
      eyebrow: "Publishub Fix",
      title: "Seu app feito com IA quebrou em produção? Eu conserto.",
      sub: `Feito com Lovable, Bolt, v0, Cursor ou Claude Code, e agora algo que funcionava parou. Me conte o que quebrou. Eu conserto em até ${FIX_TERMS.hours} horas, por preço fixo.`,
      priceNote: ` por problema · consertado em até ${FIX_TERMS.hours} horas · reembolso integral se eu não resolver`,
    },
    form: {
      title: "O que quebrou?",
      email: "Seu e-mail",
      emailPlaceholder: "voce@empresa.com",
      url: "URL do seu app",
      urlPlaceholder: "meuapp.vercel.app",
      platform: "Feito com",
      platformNone: "Escolha (opcional)",
      problem: "O que está quebrado",
      problemPlaceholder: "Ex.: o login com Google funciona no localhost, mas no site em produção dá redirect_uri_mismatch. Começou depois que pedi ao Cursor uma página de configurações.",
      problemHint: "O que você esperava, o que acontece no lugar e quando começou. Mensagens de erro ajudam.",
      submit: "Pagar e consertar",
      busy: "Abrindo o pagamento seguro…",
      after: "Você paga no checkout seguro do Stripe. Depois eu te escrevo em poucas horas.",
      needUrl: "Digite a URL do seu app, como meuapp.vercel.app.",
      needEmail: "Digite um e-mail válido, como voce@empresa.com.",
      needProblem: "Conte o que quebrou em uma ou duas frases.",
      error: "O pagamento não está disponível agora. Tente de novo em instantes.",
    },
    fixes: {
      title: "O que eu conserto",
      items: [
        "Tela branca depois do deploy",
        "Funciona no localhost, quebra em produção",
        "Login com Google ou e-mail quebrado no site em produção",
        "Checkout ou webhooks do Stripe falhando no modo live",
        "Cadastro, dados ou RLS do Supabase com erro depois de uma mudança",
        "Uma página, botão ou formulário que a IA quebrou mexendo em outra coisa",
      ],
      not: "Não é para: criar funcionalidade nova, redesign ou reescrever o app. Se o seu caso for um desses, eu aviso antes de fazer qualquer coisa e devolvo o pagamento.",
    },
    how: {
      title: "Como funciona",
      steps: [
        "Você paga e descreve o que quebrou. Eu leio em poucas horas.",
        "Eu reproduzo o problema no seu app em produção e peço o acesso necessário: em geral um convite para o repositório ou projeto. Nunca a sua senha.",
        `Em até ${FIX_TERMS.hours} horas: o conserto, como pull request ou passos exatos, e a causa, para a sua ferramenta de IA não quebrar de novo.`,
      ],
    },
    guarantee: {
      title: "Se eu não resolver, você não paga",
      text: `Um pedido cobre ${FIX_TERMS.problems === 1 ? "um problema" : `${FIX_TERMS.problems} problemas`}. Se eu não consertar em até ${FIX_TERMS.hours} horas, ou se o caso não for para mim, você recebe tudo de volta. Sem formulário: é só responder o meu e-mail.`,
    },
    founder: {
      title: "Quem conserta",
      text: "Sou o Valmir, fundador da Publishub. Eu construo com as mesmas ferramentas de IA que você e escrevi guias sobre os problemas que elas deixam em produção. Você fala comigo, não com uma fila de tickets.",
      photoAlt: "Valmir, fundador da Publishub",
    },
    faq: [
      { q: "De que acesso você precisa?", a: "Em geral um convite para o seu repositório no GitHub ou para o projeto no Lovable/Bolt. Para configurações do Supabase, Stripe ou Vercel, eu te guio na mudança ou peço um convite temporário de colaborador. Nunca peço senha." },
      { q: "E se for mais de um problema?", a: "Um pedido cobre um problema. Se eu achar outros, te digo quais são e você decide. Nada é cobrado sem você pagar por ele." },
      { q: "Meu código fica seguro?", a: "Eu mexo só no que o conserto precisa, não guardo cópia do seu código depois e você pode tirar meu acesso assim que terminar." },
      { q: "Como peço reembolso?", a: `Responda o meu e-mail ou escreva para ${SUPPORT_EMAIL}. Se eu não consertei, você recebe o valor inteiro de volta.` },
    ],
    faqTitle: "Dúvidas",
    check: "Não sabe o que quebrou? Rode o teste grátis primeiro",
  },
} as const;
