-- Public bucket for event flyers and speaker photos
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'event-images',
  'event-images',
  true,
  5242880,
  array['image/jpeg','image/png','image/webp','image/gif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Remove the old over-permissive policies if an earlier migration created them.
-- Public bucket URLs work without any policy; uploads go through the service role.
drop policy if exists "Public read access" on storage.objects;
drop policy if exists "Service role can upload" on storage.objects;
drop policy if exists "Service role can update" on storage.objects;
drop policy if exists "Service role can delete" on storage.objects;