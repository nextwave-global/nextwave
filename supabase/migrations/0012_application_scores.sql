-- Admin scoring for applications: safe to run more than once.
-- Each criterion is 0 to 10; null means it hasn't been scored yet.
alter table public.applications
  add column if not exists score_assessment smallint
    check (score_assessment between 0 and 10),
  add column if not exists score_experience smallint
    check (score_experience between 0 and 10),
  add column if not exists score_motivation smallint
    check (score_motivation between 0 and 10),
  add column if not exists review_note text;
