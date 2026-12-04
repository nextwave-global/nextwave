alter table public.registrations
add column if not exists reminder_sent_at timestamptz;

create index if not exists registrations_reminder_idx on public.registrations (event_id)
where
    reminder_sent_at is null
    and status = 'confirmed';