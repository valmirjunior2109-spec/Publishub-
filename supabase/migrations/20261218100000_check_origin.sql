-- De onde veio cada teste (o anúncio, o diretório, o post): o funil por campanha no /admin.
-- Antes, a origem só ficava gravada quando a pessoa deixava o e-mail; agora todo teste guarda.
alter table public.app_checks
  add column if not exists utm_source text check (utm_source is null or length(utm_source) <= 100),
  add column if not exists utm_medium text check (utm_medium is null or length(utm_medium) <= 100),
  add column if not exists utm_campaign text check (utm_campaign is null or length(utm_campaign) <= 100),
  add column if not exists referrer text check (referrer is null or length(referrer) <= 200);

create index if not exists app_checks_created_at_idx on public.app_checks (created_at desc);

comment on column public.app_checks.utm_campaign is 'A campanha de onde veio o teste (utm_campaign), para o funil por canal no /admin.';
comment on column public.app_checks.referrer is 'Só o domínio de onde a pessoa veio, sem www (o próprio site não conta).';
