-- Automatic scores for applications: safe to run more than once.
-- Kept apart from the admin's own scores, which always take priority.
alter table public.applications
  add column if not exists auto_assessment smallint
    check (auto_assessment between 0 and 10),
  add column if not exists auto_experience smallint
    check (auto_experience between 0 and 10),
  add column if not exists auto_motivation smallint
    check (auto_motivation between 0 and 10),
  add column if not exists auto_summary text,
  add column if not exists auto_scored_at timestamptz;
