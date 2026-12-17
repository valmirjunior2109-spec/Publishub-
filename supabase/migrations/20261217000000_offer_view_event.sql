-- O funil do Monitor pago: "offer_view" = a oferta do Monitor apareceu no relatório para quem criou o teste.
alter table public.waitlist_events drop constraint waitlist_events_event_check;
alter table public.waitlist_events add constraint waitlist_events_event_check
  check (event = any (array['page_view'::text, 'cta_click'::text, 'signup'::text, 'share_click'::text, 'offer_view'::text]));
