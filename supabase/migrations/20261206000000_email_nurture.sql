-- A sequência de e-mails da lista de espera (e o e-mail de quem rodou o Check com e-mail).
-- Migração só ADITIVA: colunas opcionais em `waitlist` e uma tabela nova de envios. O código novo não envia nada
-- antes desta migração rodar (o agendamento só registra o erro no log); rode-a no SQL Editor do Supabase.
--
-- Segurança: o mesmo padrão das outras tabelas: RLS ligado, sem policies, só a service_role (o servidor) acessa.

-- ---------------------------------------------------------------- waitlist: o estado da sequência
-- o dia 0 da sequência de cada inscrição (os passos contam dias a partir daqui)
alter table public.waitlist add column if not exists nurture_started_at timestamptz not null default now();
-- o próximo passo a enviar: 0 boas-vindas, 1 rode o Check, 2 Founding, 3 educativo, 4 últimas vagas, 5 terminou
alter table public.waitlist add column if not exists nurture_step smallint not null default 0 check (nurture_step between 0 and 5);
-- quando saiu o último e-mail da sequência (no máximo um e-mail por pessoa a cada 2 dias, fora as boas-vindas)
alter table public.waitlist add column if not exists nurture_last_at timestamptz;
-- descadastro pelo link do e-mail: nada mais da sequência sai para esta inscrição
alter table public.waitlist add column if not exists unsubscribed_at timestamptz;
-- o último teste do /check feito com este e-mail, e quando o e-mail sobre ele saiu (ou foi dispensado)
alter table public.waitlist add column if not exists last_check_id uuid;
alter table public.waitlist add column if not exists check_followup_at timestamptz;

-- Quem já estava na lista antes desta migração não recebe as boas-vindas atrasadas: começa no passo 1
-- ("rode o Check"), contado a partir de hoje. Só as linhas que ainda estão no passo 0 E foram criadas antes
-- de agora: rodar a migração de novo não volta ninguém.
update public.waitlist set nurture_step = 1 where nurture_step = 0 and created_at < now() - interval '1 minute';

create index if not exists waitlist_nurture_idx on public.waitlist (nurture_step, nurture_last_at) where unsubscribed_at is null;
create index if not exists waitlist_last_check_idx on public.waitlist (last_check_id) where last_check_id is not null;

-- ---------------------------------------------------------------- nurture_sends: o histórico dos envios
-- Um registro por e-mail enviado, para medir (quantos receberam cada passo, quantos viraram Founding).
create table if not exists public.nurture_sends (
  id            bigint generated always as identity primary key,
  waitlist_id   uuid not null references public.waitlist (id) on delete cascade,
  -- welcome | run_check | founding | lesson | last_call | check_followup
  kind          text not null check (length(kind) <= 30),
  locale        text not null default 'en' check (locale in ('en', 'pt')),
  sent_at       timestamptz not null default now()
);

create index if not exists nurture_sends_waitlist_idx on public.nurture_sends (waitlist_id, sent_at desc);
create index if not exists nurture_sends_kind_idx on public.nurture_sends (kind, sent_at desc);

alter table public.nurture_sends enable row level security;
revoke all on public.nurture_sends from anon, authenticated;
