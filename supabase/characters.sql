-- Reference mirror of migration "nova_custom_characters" (Admin > Nova look > Custom characters).
create table if not exists public.nova_characters (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 60),
  type text not null check (type in ('3d','sprite')),
  status text not null default 'draft' check (status in ('draft','ready')),
  size_bytes bigint not null default 0,
  files text[] not null default '{}',
  config jsonb not null default '{}',
  thumb text,
  rev integer not null default 1,
  created_at timestamptz not null default now()
);
alter table public.nova_characters enable row level security;
create policy "admin manages characters" on public.nova_characters for all to authenticated
  using (public.admin_can_any(array['content','three'])) with check (public.admin_can_any(array['content','three']));

-- public bucket: visitors fetch the files by URL; only admins can list, write or delete
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('characters','characters', true, 52428800,
  array['model/gltf-binary','model/gltf+json','application/octet-stream','image/png','image/jpeg','image/webp','application/json'])
on conflict (id) do nothing;
create policy "admin lists characters" on storage.objects for select to authenticated
  using (bucket_id = 'characters' and public.admin_can_any(array['content','three']));
create policy "admin uploads characters" on storage.objects for insert to authenticated
  with check (bucket_id = 'characters' and public.admin_can_any(array['content','three']));
create policy "admin edits characters" on storage.objects for update to authenticated
  using (bucket_id = 'characters' and public.admin_can_any(array['content','three']));
create policy "admin deletes characters" on storage.objects for delete to authenticated
  using (bucket_id = 'characters' and public.admin_can_any(array['content','three']));
-- migration "nova_characters_archive"
alter table public.nova_characters add column if not exists archived boolean not null default false;
