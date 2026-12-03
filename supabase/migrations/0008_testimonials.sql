-- Testimonials: safe to run even if the table already exists
create table if not exists public.testimonials (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  role         text,
  email        text not null,
  quote        text not null,
  rating       integer not null default 5 check (rating between 1 and 5),
  event_id     text references public.events(id) on delete set null,
  status       text not null default 'pending'
               check (status in ('pending','approved','rejected')),
  is_featured  boolean not null default false,
  reviewed_at  timestamptz,
  reviewed_by  text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.testimonials
  add column if not exists reviewed_at timestamptz,
  add column if not exists reviewed_by text;

create index if not exists testimonials_status_idx  on public.testimonials(status);
create index if not exists testimonials_created_idx on public.testimonials(created_at desc);
create unique index if not exists testimonials_email_unique
  on public.testimonials(lower(email));

drop trigger if exists testimonials_set_updated_at on public.testimonials;
create trigger testimonials_set_updated_at before update on public.testimonials
  for each row execute function public.set_updated_at();

-- Reviewer emails are private. RLS on with NO public policy means the anon key
-- can't read anything; every read and write goes through the server (service role).
alter table public.testimonials enable row level security;
drop policy if exists "testimonials_public_read" on public.testimonials;

-- The old public view is no longer used
drop view if exists public.approved_testimonials;