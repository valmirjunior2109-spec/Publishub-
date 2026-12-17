# Posts: teste grátis na home, Monitor pago

Objetivo: levar quem constrói com Claude Code, Cursor, Lovable e Bolt à home, onde o teste grátis fica no topo. A pessoa cola a URL ali mesmo. No relatório, logo depois da lista de problemas, aparece a oferta do Publishub Monitor (US$ 19/mês): o mesmo teste todo dia, com e-mail só quando algo novo quebra.

O funil, passo a passo (todos medidos, seção 5):

1. Post com link para a home (com UTM).
2. Home: a promessa "Know your app broke before your users do" e o campo do teste no topo.
3. Teste roda sozinho, cerca de um minuto.
4. Relatório: problemas primeiro, depois a oferta do Monitor. A frase muda se o app passou ou não.
5. Stripe Checkout. O webhook liga o monitor. Cancelamento pelo próprio cliente em `/billing`.

Nada aqui é feito à mão: ninguém testa app de ninguém.

Regras:
- O nome nunca aparece sozinho: sempre com o que a Publishub faz (`docs/marca/posicionamento.md`).
- Abrir com a dor ("saber pelo usuário que o app quebrou"), não com a ferramenta.
- Prometer só o que o teste e o Monitor cobrem hoje: páginas públicas, só leitura (crashes de JavaScript, requisições que falham, páginas e links quebrados, celular). Login e checkout automáticos ainda não existem. O teste de cadastro é beta e grátis, não faz parte do Monitor.
- Não prometer auditoria de segurança.
- Todo link leva UTM, para medir de onde veio cada teste e cada assinatura (seção 5).

Links (troque `utm_source` pelo lugar do post: `x`, `reddit`, `discord`, `whatsapp`...):
- Inglês: `https://getpublishub.com/?utm_source=x&utm_medium=social&utm_campaign=monitor`
- Português: `https://getpublishub.com/pt?utm_source=x&utm_medium=social&utm_campaign=monitor`

Use a home, não `/check`: é ela que traz a promessa do Monitor junto do teste. `/check` continua valendo em respostas a quem já quer testar (seção 4).

---

## 1. Post no X (um post só, até 280 caracteres; o link conta 23)

Inglês (274):

> Built with Claude Code, Cursor, Lovable or Bolt?
>
> Know your app broke before your users do. Paste your URL: Publishub opens it in a real browser and lists crashes and broken pages. Free.
>
> $19/mo to check it daily and email you when something breaks.
>
> [link]

Português (278):

> Fez um app com Claude Code, Cursor, Lovable ou Bolt?
>
> Saiba que o app quebrou antes dos usuários. Cola a URL: a Publishub abre num navegador real e mostra crashes e páginas quebradas. Grátis.
>
> US$ 19/mês para testar todo dia e avisar quando algo quebra.
>
> [link]

---

## 2. Grupos (Reddit, Discord, comunidades de Claude Code / Cursor / Lovable), inglês

Título (Reddit): `How do you find out your AI-built app broke? I kept hearing it from users, so I built a checker`

> Hi, I'm Valmir. AI coding tools ship fast, but a change can compile, pass the build and still break a page in production. I kept finding out from users, so I built Publishub: know your app broke before your users do.
>
> Paste your app's URL on the home page and in about a minute it opens your public pages in a real browser, on desktop and phone, and lists JavaScript crashes, failed requests, broken pages and broken links. The report is written to paste straight into Claude Code or Cursor.
>
> - Free, no sign-up: [link]
> - Read-only: it never logs in or submits forms.
> - Right under the problems, the report offers the Monitor: the same check every day, with an email only when something new breaks ($19/mo, cancel yourself anytime).
>
> If it finds something weird or misses something obvious, tell me here. That feedback is what I'm after.

Antes de postar: leia as regras do grupo. Muitos subreddits e servidores proíbem autopromoção; nesses, poste no canal de "show your project" ou peça ao moderador.

---

## 3. Grupos brasileiros (português)

> Como você descobre que o seu app feito com IA quebrou? Eu descobria pelos usuários.
>
> Uma mudança da IA pode compilar, passar no build e ainda assim quebrar uma página em produção. Fiz a Publishub para isso: saber que o app quebrou antes dos seus usuários.
>
> Cola a URL do app na página inicial e, em cerca de um minuto, ela abre suas páginas públicas num navegador de verdade, no computador e no celular, e mostra crashes de JavaScript, requisições com falha, páginas e links quebrados. O relatório sai pronto para colar no seu agente de código.
>
> - Grátis, sem cadastro: [link]
> - Só leitura: nunca faz login nem envia formulário.
> - Logo abaixo dos problemas, o relatório oferece o Monitor: o mesmo teste todo dia, com e-mail só quando algo novo quebra (US$ 19/mês, cancela sozinho quando quiser).
>
> Se o teste achar algo estranho ou deixar passar algo óbvio, me conta aqui.

---

## 4. Respostas prontas

Quem comentar o link do app (não testamos à mão; o teste roda sozinho). Aqui o link pode ir direto para `/check?utm_source=...&utm_campaign=monitor`, porque a pessoa já quer testar:

> Run it here, it takes about a minute: [link]. The report lists anything broken, ready to paste into your agent. Right below it you can turn on the Monitor, so the next break reaches you before your users.

> Roda aqui, leva cerca de um minuto: [link]. O relatório mostra o que quebrou, pronto para colar no seu agente. Logo abaixo dá para ligar o Monitor, para a próxima quebra chegar em você antes dos usuários.

Quem testou e o app passou ("tudo verde, preciso do Monitor?"):

> Today, no. The next deploy is the risk: a passing app is exactly when you stop looking. The Monitor reruns the check every day and emails you only if something breaks.

> Hoje, não. O risco é o próximo deploy: app que passou é justamente o que ninguém olha mais. O Monitor repete o teste todo dia e só te avisa se algo quebrar.

"Por que pagar se o teste é grátis?":

> The check runs once, when you remember to. The Monitor runs it every day after your deploys and only emails you when something NEW breaks, so you hear it from Publishub instead of a user.

> O teste roda uma vez, quando você lembra. O Monitor roda todo dia depois dos seus deploys e só te avisa quando algo NOVO quebra, para você saber pela Publishub e não por um usuário.

"Por que US$ 19 se ainda está no começo?":

> Today it already replaces opening every page on desktop and phone after each deploy, for up to 3 apps (under $6.50 each). Subscribing now locks the price at $19 while you stay subscribed, login flows included when they launch. First payment refundable within 14 days.

> Hoje ela já substitui abrir cada página no computador e no celular depois de cada deploy, para até 3 apps (menos de US$ 6,50 cada). Quem assina agora trava o preço em US$ 19 enquanto seguir assinando, com os fluxos de login inclusos quando entrarem. Primeira mensalidade reembolsável em até 14 dias.

"Testa login/checkout?":

> Not yet. Today it covers public pages, read-only. Flows behind a login are in development and will be included in the Monitor at the same price.

> Ainda não. Hoje cobre as páginas públicas, só leitura. Fluxos com login estão em desenvolvimento e entram no Monitor pelo mesmo preço.

---

## 5. Medir (sem planilha)

A UTM da primeira visita fica guardada no navegador e vai junto em todos os eventos seguintes, inclusive no relatório. Cada assinatura também leva a UTM no metadata da assinatura no Stripe e no evento `founding_subscription_started` do PostHog.

O funil de uma campanha, etapa por etapa, no Supabase:

```sql
select utm_source,
  count(distinct ip_hash) filter (where event = 'page_view') visitou,
  count(distinct ip_hash) filter (where event = 'page_view' and detail in ('home', 'pt')) visitou_home,
  count(distinct ip_hash) filter (where event = 'cta_click' and detail in ('check_home_hero', 'check_home_final', 'check_check_hero', 'check_check_shared')) rodou_teste,
  count(distinct ip_hash) filter (where event = 'cta_click' and detail = 'check_home_hero') rodou_teste_topo_home,
  count(distinct ip_hash) filter (where event = 'offer_view') viu_oferta,
  count(distinct ip_hash) filter (where event = 'offer_view' and detail = 'monitor_problems') viu_oferta_com_problemas,
  count(distinct ip_hash) filter (where event = 'cta_click' and detail = 'check_monitor_checkout') abriu_pagamento
from waitlist_events
where utm_campaign = 'monitor'
group by 1
order by 2 desc;
```

`rodou_teste` soma o teste de qualquer página (topo e fim da home, `/check`, relatório compartilhado); `rodou_teste_topo_home` mostra quanto veio do campo novo no topo.

Como ler:
- `visitou` → `rodou_teste`: o post e a home convencem a testar? Se cair aqui, mexa no post ou no topo da home.
- `rodou_teste` → `viu_oferta`: o teste termina e o relatório abre? Se cair aqui, olhe falhas do teste.
- `viu_oferta` → `abriu_pagamento`: a oferta convence? Compare `monitor_problems` com `monitor_clean` para ver qual relatório vende mais.
- Assinatura confirmada: no Stripe, ou em `founding_subscriptions`.
