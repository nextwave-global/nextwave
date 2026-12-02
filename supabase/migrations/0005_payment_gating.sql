-- ============================================
-- Payment gating: tokenized meeting links
-- ============================================

-- Events: the protected meeting URL + optional note
alter table public.events
  add column if not exists meeting_url   text,
  add column if not exists meeting_notes text;

-- Registrations: per-registrant payment state + reference + gate token
alter table public.registrations
  add column if not exists payment_status text not null default 'not_required'
    check (payment_status in ('not_required','pending','verified','rejected')),
  add column if not exists payment_reference text,
  add column if not exists payment_verified_at timestamptz,
  add column if not exists meeting_access_token text;

create unique index if not exists registrations_reference_idx
  on public.registrations(payment_reference)
  where payment_reference is not null;

create unique index if not exists registrations_token_idx
  on public.registrations(meeting_access_token)
  where meeting_access_token is not null;

-- Backfill: existing paid-free registrations for paid events → not_required for now.
-- When you flip payment_required on an event, only NEW registrations get 'pending'.
-- Existing rows keep 'not_required' so nobody gets locked out of an event they already got into.
update public.registrations r
set payment_status = 'not_required'
where payment_status is null;

-- Re-expose new event cols in the view
drop view if exists public.events_with_status;
create view public.events_with_status as
select
  e.*,
  case
    when e.override_status is not null then e.override_status
    when e.starts_at is null then 'draft'
    when now() < e.starts_at then 'upcoming'
    when e.ends_at is not null and now() between e.starts_at and e.ends_at then 'live'
    when e.ends_at is null and now() between e.starts_at and (e.starts_at + interval '3 hours') then 'live'
    else 'past'
  end as computed_status
from public.events e;