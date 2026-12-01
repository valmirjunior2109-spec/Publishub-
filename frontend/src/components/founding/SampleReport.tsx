import { PixelIcon } from "@/components/ui/Pixel";
import type { Locale } from "@/lib/i18n";

/**
 * Um relatório de exemplo na página /founding: "an audit is too vague", então a página mostra o formato do que
 * chega na caixa de entrada antes de a pessoa pedir qualquer coisa. Inclui uma falha silenciosa (o formulário diz
 * "obrigado" e a mensagem nunca chega), o caso mais caro e o que um teste comum não pega. É um EXEMPLO ILUSTRATIVO, e diz isso:
 * app fictício, nenhum dado de cliente. Trocar por um relatório real (com permissão) quando houver.
 */

type Result = "fail" | "pass" | "warn";

interface Step {
  flow: string;
  result: Result;
  detail: string;
}

const COPY = {
  en: {
    eyebrow: "What lands in your inbox",
    title: "A sample report",
    label: "Illustrative example: a made-up app, same format as the real reports.",
    app: "App",
    appName: "bookings-demo.lovable.app (example)",
    checked: "Checked by hand",
    when: "Production · Tuesday 14:05",
    status: { fail: "Broken", pass: "Works", warn: "Looks wrong" },
    steps: [
      { flow: "Sign-up", result: "fail", detail: "The Create account button does nothing on mobile Safari. The request to /api/signup returns 500. Screenshot of each step attached." },
      { flow: "Login", result: "pass", detail: "Email and password, then Google. Both land on the dashboard." },
      { flow: "Password reset", result: "pass", detail: "Email arrived in 40 seconds; the link works once and then expires, as it should." },
      { flow: "Checkout", result: "warn", detail: "Payment works, but the confirmation page shows the price as “1,900 c” instead of “$19.00”." },
      { flow: "Contact form", result: "fail", detail: "Silent failure: the page says “Thanks, we'll be in touch”, but the tagged test message never reached the inbox. No error anywhere. From the outside, it just looks like a quiet week." },
    ] as Step[],
    reproTitle: "How to reproduce the sign-up failure",
    repro: ["Open the site on an iPhone (Safari)", "Tap Sign up, fill in email and password", "Tap Create account: nothing happens, no error shown"],
    agentTitle: "Ready to hand to your AI agent",
    agent: "Sign-up fails on mobile Safari: POST /api/signup returns 500 after the latest change to the auth form. Desktop Chrome works. Find what changed in the form handler and fix it without touching login.",
  },
  pt: {
    eyebrow: "O que chega na sua caixa de entrada",
    title: "Um relatório de exemplo",
    label: "Exemplo ilustrativo: um app inventado, no mesmo formato dos relatórios reais.",
    app: "App",
    appName: "agendamentos-demo.lovable.app (exemplo)",
    checked: "Verificado à mão",
    when: "Produção · terça, 14h05",
    status: { fail: "Quebrado", pass: "Funciona", warn: "Parece errado" },
    steps: [
      { flow: "Cadastro", result: "fail", detail: "O botão Criar conta não faz nada no Safari do celular. A requisição para /api/signup responde 500. Print de cada passo em anexo." },
      { flow: "Login", result: "pass", detail: "E-mail e senha, depois Google. Os dois chegam ao painel." },
      { flow: "Recuperar senha", result: "pass", detail: "O e-mail chegou em 40 segundos; o link funciona uma vez e depois expira, como deveria." },
      { flow: "Checkout", result: "warn", detail: "O pagamento funciona, mas a página de confirmação mostra o preço como “1.900 c” em vez de “US$ 19,00”." },
      { flow: "Formulário de contato", result: "fail", detail: "Falha silenciosa: a página diz “Obrigado, entraremos em contato”, mas a mensagem de teste marcada nunca chegou à caixa de entrada. Nenhum erro em lugar nenhum. De fora, parece só uma semana fraca." },
    ] as Step[],
    reproTitle: "Como reproduzir a falha no cadastro",
    repro: ["Abra o site num iPhone (Safari)", "Toque em Cadastrar, preencha e-mail e senha", "Toque em Criar conta: nada acontece, nenhum erro aparece"],
    agentTitle: "Pronto para passar ao seu agente de IA",
    agent: "O cadastro falha no Safari do celular: POST /api/signup responde 500 depois da última mudança no formulário de autenticação. No Chrome do computador funciona. Encontre o que mudou no handler do formulário e corrija sem mexer no login.",
  },
} satisfies Record<Locale, unknown>;

const TONE: Record<Result, { icon: "fail" | "pass" | "inconclusive"; className: string }> = {
  fail: { icon: "fail", className: "text-critical" },
  pass: { icon: "pass", className: "text-success" },
  warn: { icon: "inconclusive", className: "text-warning" },
};

export function SampleReport({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <section aria-labelledby="sample-report-heading" className="container-page py-16 sm:py-24">
      <p className="eyebrow">{t.eyebrow}</p>
      <h2 id="sample-report-heading" className="mt-3 text-3xl font-bold sm:text-[2.5rem] sm:leading-[1.1]">
        {t.title}
      </h2>
      <p className="mt-3 text-[15px] text-muted">{t.label}</p>

      <article className="mt-8 max-w-3xl rounded-md border border-line-strong bg-card p-5 shadow-[5px_5px_0_0_var(--line)] sm:p-8">
        <dl className="grid gap-x-8 gap-y-2 text-[15px] sm:grid-cols-2">
          <div className="min-w-0">
            <dt className="text-muted">{t.app}</dt>
            <dd className="break-words font-semibold">{t.appName}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.checked}</dt>
            <dd className="font-semibold">{t.when}</dd>
          </div>
        </dl>

        <ul className="mt-6 grid gap-3">
          {t.steps.map((step) => (
            <li key={step.flow} className="rounded-md border border-line p-4">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold">{step.flow}</span>
                <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${TONE[step.result].className}`}>
                  <PixelIcon name={TONE[step.result].icon} size={14} />
                  {t.status[step.result]}
                </span>
              </p>
              <p className="mt-1 text-[15px] text-muted">{step.detail}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 font-semibold">{t.reproTitle}</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-6 text-[15px]">
          {t.repro.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>

        <h3 className="mt-6 font-semibold">{t.agentTitle}</h3>
        <p className="mt-2 rounded-md border border-line bg-surface p-4 font-mono text-sm leading-relaxed">{t.agent}</p>
      </article>
    </section>
  );
}
