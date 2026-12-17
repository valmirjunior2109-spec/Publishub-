-- Relatório completo pago (US$ 9, pagamento único): o resumo do teste é grátis; os detalhes de todos os problemas,
-- a evidência e o prompt para o agente só saem pela API depois do pagamento (ou de uma assinatura do Monitor).
alter table public.app_checks
  add column if not exists unlocked_at timestamptz,
  add column if not exists unlock_session_id text;

comment on column public.app_checks.unlocked_at is 'Quando o relatório completo foi liberado (pagamento único de US$ 9, assinatura do Monitor ou reteste de um relatório já liberado).';
comment on column public.app_checks.unlock_session_id is 'A sessão do Stripe Checkout que pagou o relatório (ou "monitor:<id>"/"recheck:<id>" quando veio de outro caminho).';

