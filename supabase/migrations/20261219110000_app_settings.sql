-- Configuração que o próprio servidor cria e guarda, para o dono não copiar segredos à mão:
--   github_app: o GitHub App do Pearcrow Fix, criado pelo fluxo de manifesto em /admin (id, slug, pem, client_id, client_secret);
--   fix_agent:  os ids do ambiente e do agente do Claude Managed Agents, criados no primeiro uso.
-- Variáveis de ambiente com os mesmos valores têm prioridade. Segurança: RLS ligado, sem policy; só a service_role lê.
create table if not exists public.app_settings (
  key        text primary key check (length(key) <= 100),
  value      jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.app_settings enable row level security;
revoke all on public.app_settings from anon, authenticated;
comment on table public.app_settings is 'Configuração do servidor criada pelo próprio app (GitHub App do Pearcrow Fix, ids do agente). Só a service_role lê.';
