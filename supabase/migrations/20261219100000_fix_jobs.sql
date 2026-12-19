-- Pearcrow Fix: a assinatura de US$ 19/mês também corrige os problemas do relatório direto no GitHub do cliente.
-- Fluxo (tudo automático, ninguém da Pearcrow mexe no código): quem criou o teste pede a correção no relatório →
-- paga a assinatura (ou já é assinante) → instala o GitHub App da Pearcrow e escolhe o repositório → um agente
-- (Claude Managed Agents) clona o repo num sandbox, corrige, roda o build e faz push de um branch → a Pearcrow abre o PR
-- e faz o merge quando os checks do repositório passam.
-- Migração só ADITIVA: uma tabela nova. Segurança: RLS ligado, sem policy; só a service_role (o servidor) acessa.

create table if not exists public.fix_jobs (
  id                 uuid primary key default gen_random_uuid(),
  check_id           uuid not null references public.app_checks (id) on delete cascade,
  email              text check (length(email) <= 320),
  locale             text not null default 'en' check (locale in ('en', 'pt')),
  -- o segredo do link /fix/<id>?k=<chave>: guardado só como hash sha256
  access_hash        text not null,
  status             text not null default 'awaiting_payment' check (status in (
    'awaiting_payment', 'awaiting_github', 'choose_repo', 'running', 'pr_open', 'merged',
    'checks_failed', 'no_changes', 'failed'
  )),
  paid_at            timestamptz,
  stripe_session_id  text,
  -- as instalações do GitHub App que a pessoa provou ter acesso (OAuth na instalação)
  installation_ids   bigint[] not null default '{}',
  github_login       text,
  installation_id    bigint,
  repo               text check (length(repo) <= 200),
  base_branch        text,
  branch             text,
  agent_session_id   text,
  token_refreshed_at timestamptz,
  pr_number          integer,
  pr_url             text,
  summary            text check (length(summary) <= 20000),
  error              text check (length(error) <= 2000),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  started_at         timestamptz,
  finished_at        timestamptz,
  merged_at          timestamptz
);

create index if not exists fix_jobs_check_idx on public.fix_jobs (check_id, created_at desc);
create index if not exists fix_jobs_active_idx on public.fix_jobs (status, updated_at) where status in ('running', 'pr_open');

alter table public.fix_jobs enable row level security;
revoke all on public.fix_jobs from anon, authenticated;

comment on table public.fix_jobs is 'Pearcrow Fix: correções automáticas dos problemas de um relatório, com PR e merge no GitHub do assinante.';
