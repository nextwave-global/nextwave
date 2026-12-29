-- Applications for team roles (/careers): safe to run more than once
create table if not exists public.applications (
  id             uuid primary key default gen_random_uuid(),
  role_slug      text not null,
  full_name      text not null,
  email          text not null,
  phone          text not null,
  university     text not null,
  course         text not null,
  level          text not null,
  experience     text,
  motivation     text not null,
  assessment     text not null,
  portfolio      text,
  availability   text not null,
  status         text not null default 'new'
                 check (status in ('new','shortlisted','accepted','rejected')),
  reviewed_at    timestamptz,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists applications_created_idx
  on public.applications(created_at desc);

-- One application per person per role; they can still apply for other roles
create unique index if not exists applications_email_role_unique
  on public.applications(lower(email), role_slug);

drop trigger if exists applications_set_updated_at on public.applications;
create trigger applications_set_updated_at before update on public.applications
  for each row execute function public.set_updated_at();

-- Applicant details are private. RLS on with NO policy means the anon key can't
-- read anything; every read and write goes through the server (service role).
alter table public.applications enable row level security;
