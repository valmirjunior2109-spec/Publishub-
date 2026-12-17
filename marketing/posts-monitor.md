# Posts: teste grátis automático, Monitor pago

Objetivo: levar quem constrói com Claude Code, Cursor, Lovable e Bolt ao teste grátis (`/check`). No relatório, quem quiser liga o Publishub Monitor (US$ 19/mês): o mesmo teste todo dia, com e-mail só quando algo novo quebra.

Nada aqui é feito à mão: ninguém testa app de ninguém. O post leva ao teste, o teste leva ao Monitor, o Stripe cobra e o webhook liga o monitor.

Regras:
- O nome nunca aparece sozinho: sempre com o que a Publishub faz (`docs/marca/posicionamento.md`).
- Prometer só o que o teste e o Monitor cobrem hoje: páginas públicas, só leitura (crashes de JavaScript, requisições que falham, páginas e links quebrados, celular). Login e checkout automáticos ainda não existem. O teste de cadastro é beta e grátis, não faz parte do Monitor.
- Não prometer auditoria de segurança.
- Todo link leva UTM, para medir de onde veio cada teste e cada assinatura (seção 5).

Links (troque `utm_source` pelo lugar do post):
- Inglês: `https://getpublishub.com/check?utm_source=x&utm_medium=social&utm_campaign=monitor`
- Português: `https://getpublishub.com/pt/check?utm_source=x&utm_medium=social&utm_campaign=monitor`

---

## 1. Post no X (um post só, até 280 caracteres; o link conta 23)

Inglês:

> Built with Claude Code, Cursor, Lovable or Bolt?
>
> Paste your URL. In about a minute Publishub opens it in a real browser and shows crashes, failed requests and broken pages. Free.
>
> Want it every day, with an email only when something new breaks? $19/mo.
>
> [link]

Português:

> Fez um app com Claude Code, Cursor, Lovable ou Bolt?
>
> Cola a URL. Em 1 minuto a Publishub abre num navegador real e mostra crashes, requisições com falha e páginas quebradas. Grátis.
>
> Quer isso todo dia, com e-mail só quando algo novo quebra? US$ 19/mês.
>
> [link]

---

## 2. Grupos (Reddit, Discord, comunidades de Claude Code / Cursor / Lovable), inglês

Título (Reddit): `I built a free checker for AI-built apps: paste your URL, see what's broken in a real browser`

> Hi, I'm Valmir. AI coding tools ship fast, but a change can compile, pass the build and still break a page in production. I kept finding out from users, so I built Publishub: it checks that your AI-built app still works, before your users do.
>
> Paste your app's URL and in about a minute it opens your public pages in a real browser, on desktop and phone, and lists JavaScript crashes, failed requests, broken pages and broken links. The report is written to paste straight into Claude Code or Cursor.
>
> - Free, no sign-up: [link]
> - Read-only: it never logs in or submits forms.
> - If you want it to keep watching, the Monitor runs the same check every day and emails you only when something new breaks ($19/mo, cancel yourself anytime).
>
> If it finds something weird or misses something obvious, tell me here. That feedback is what I'm after.

Antes de postar: leia as regras do grupo. Muitos subreddits e servidores proíbem autopromoção; nesses, poste no canal de "show your project" ou peça ao moderador.

---

## 3. Grupos brasileiros (português)

> Construiu um app com Claude Code, Cursor, Lovable ou Bolt?
>
> Uma mudança da IA pode compilar, passar no build e ainda assim quebrar uma página em produção. Fiz a Publishub para verificar se o seu app feito com IA continua funcionando, antes dos seus usuários.
>
> Cola a URL do app e, em cerca de um minuto, ela abre suas páginas públicas num navegador de verdade, no computador e no celular, e mostra crashes de JavaScript, requisições com falha, páginas e links quebrados. O relatório sai pronto para colar no seu agente de código.
>
> - Grátis, sem cadastro: [link]
> - Só leitura: nunca faz login nem envia formulário.
> - Se quiser que ela continue de olho, o Monitor roda o mesmo teste todo dia e te avisa por e-mail só quando algo novo quebra (US$ 19/mês, cancela sozinho quando quiser).
>
> Se o teste achar algo estranho ou deixar passar algo óbvio, me conta aqui.

---

## 4. Respostas prontas

Quem comentar o link do app (não testamos à mão; o teste roda sozinho):

> Run it here, it takes about a minute: [link]. The report lists anything broken with the steps to reproduce, ready for your agent. If you want it checked every day after that, turn on the Monitor from the report.

> Roda aqui, leva cerca de um minuto: [link]. O relatório mostra o que quebrou, com os passos para reproduzir, pronto para o seu agente. Se quiser o teste todo dia depois disso, liga o Monitor no próprio relatório.

"Por que pagar se o teste é grátis?":

> The check runs once, when you remember to. The Monitor runs it every day after your deploys and only emails you when something NEW breaks, so you hear it from Publishub instead of a user.

> O teste roda uma vez, quando você lembra. O Monitor roda todo dia depois dos seus deploys e só te avisa quando algo NOVO quebra, para você saber pela Publishub e não por um usuário.

"Testa login/checkout?":

> Not yet. Today it covers public pages, read-only. Flows behind a login are in development and will be included in the Monitor at the same price.

> Ainda não. Hoje cobre as páginas públicas, só leitura. Fluxos com login estão em desenvolvimento e entram no Monitor pelo mesmo preço.

---

## 5. Medir (sem planilha)

Cada visita guarda a UTM em `waitlist_events`, e cada assinatura leva a UTM no metadata da assinatura no Stripe e no evento `founding_subscription_started` do PostHog. Para ver o resultado de uma campanha no Supabase:

```sql
select utm_source, event, detail, count(distinct ip_hash) pessoas
from waitlist_events
where utm_campaign = 'monitor'
group by 1, 2, 3
order by 1, 4 desc;
```

`cta_click` com `check_monitor_checkout` = abriu o pagamento do Monitor a partir do relatório.
