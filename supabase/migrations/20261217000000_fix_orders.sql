-- O pivô de dezembro de 2026: "seu app feito com IA quebrou? Eu conserto", pagamento único e preço fixo.
-- Migração só ADITIVA: uma tabela nova.
--
-- Como funciona:
--   1. A pessoa preenche /fix (e-mail, URL do app, o que quebrou). POST /api/fix/checkout grava o pedido aqui
--      com status 'pending' e abre um Stripe Checkout em modo "payment" com o id do pedido no metadata.
--   2. O webhook do Stripe (checkout.session.completed) marca 'paid' e manda um e-mail ao fundador.
--      checkout.session.expired marca 'expired'. Um reembolso feito no painel do Stripe (charge.refunded) marca 'refunded'.
--   3. O fundador muda para 'delivered' à mão (SQL ou /admin) quando entregar o conserto.
--
-- RLS ligado, sem policy: só a service_role (o servidor) lê e escreve.

create table if not exists public.fix_orders (
  id                          uuid primary key default gen_random_uuid(),
  email                       text not null,
  app_url                     text not null,
  problem                     text not null,
  -- onde o app foi feito (lovable, bolt, cursor, ...), opcional
  platform                    text,
  locale                      text not null default 'en' check (locale in ('en', 'pt')),
  status                      text not null default 'pending' check (status in ('pending', 'paid', 'expired', 'refunded', 'delivered')),
  -- em centavos, o valor cobrado de fato (vem do Stripe quando paga)
  amount                      integer,
  currency                    text,
  stripe_checkout_session_id  text unique,
  stripe_payment_intent_id    text,
  check_id                    uuid,
  source                      text,
  utm_source                  text,
  utm_medium                  text,
  utm_campaign                text,
  utm_content                 text,
  ip_hash                     text,
  paid_at                     timestamptz,
  delivered_at                timestamptz,
  created_at                  timestamptz not null default now(),
  updated_at                  timestamptz not null default now()
);

create index if not exists fix_orders_status_idx on public.fix_orders (status, created_at desc);
create index if not exists fix_orders_ip_idx on public.fix_orders (ip_hash, created_at desc);
create index if not exists fix_orders_payment_intent_idx on public.fix_orders (stripe_payment_intent_id);

alter table public.fix_orders enable row level security;
revoke all on public.fix_orders from anon, authenticated;
