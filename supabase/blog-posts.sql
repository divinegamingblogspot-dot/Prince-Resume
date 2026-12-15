-- marketerr: blog posts you write from /admin -> Blog.
-- (Already applied to the marketerr project on 2026-12-15.) Run ONCE in Supabase > SQL Editor (safe to run again). Uses the same public.is_admin() as the rest of the admin.

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  slug         text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{2,80}$'),
  title        text not null check (char_length(title) between 3 and 160),
  excerpt      text check (char_length(excerpt) <= 320),        -- also used as the Google description
  body         text not null default '' check (char_length(body) <= 60000),
  cover_url    text,
  category     text check (char_length(category) <= 60),
  tags         text[] not null default '{}',
  meta_title   text check (char_length(meta_title) <= 70),
  published_on date not null default current_date,
  published    boolean not null default false
);

create or replace function public.posts_touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before update on public.posts for each row execute function public.posts_touch();

alter table public.posts enable row level security;

drop policy if exists "public reads published posts" on public.posts;
create policy "public reads published posts" on public.posts
  for select to anon, authenticated using (published = true);

drop policy if exists "admin manages posts" on public.posts;
create policy "admin manages posts" on public.posts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
