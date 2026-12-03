-- Keep events.registered in sync with confirmed registrations automatically.
-- Fixes: deleted/cancelled registrants never freeing up slots.

create or replace function public.sync_event_registered()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  affected_event text;
begin
  for affected_event in
    select distinct t.id
    from unnest(array[
      case when tg_op in ('UPDATE', 'DELETE') then old.event_id end,
      case when tg_op in ('INSERT', 'UPDATE') then new.event_id end
    ]) as t(id)
    where t.id is not null
  loop
    update public.events
    set registered = (
      select count(*)
      from public.registrations r
      where r.event_id = affected_event
        and r.status = 'confirmed'
    )
    where id = affected_event;
  end loop;

  return null;
end $$;

drop trigger if exists registrations_sync_registered on public.registrations;
create trigger registrations_sync_registered
  after insert or delete or update of status, event_id on public.registrations
  for each row execute function public.sync_event_registered();

-- One-time repair: recount every event from the real data
update public.events e
set registered = (
  select count(*)
  from public.registrations r
  where r.event_id = e.id
    and r.status = 'confirmed'
);