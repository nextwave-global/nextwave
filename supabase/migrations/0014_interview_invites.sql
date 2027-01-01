-- Remembers the last interview invitation sent to an applicant.
-- Safe to run more than once.
alter table public.applications
  add column if not exists interview_at timestamptz,
  add column if not exists interview_sent_at timestamptz;
