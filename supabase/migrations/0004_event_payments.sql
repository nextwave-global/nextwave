-- Add payment configuration to events
alter table public.events
  add column if not exists payment_required boolean not null default false,
  add column if not exists payment_bank_name text,
  add column if not exists payment_account_name text,
  add column if not exists payment_account_number text,
  add column if not exists payment_amount numeric(12,2),
  add column if not exists payment_currency text not null default 'NGN',
  add column if not exists payment_instructions text;

-- Expose in the derived view (drop + recreate to pick up new cols)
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