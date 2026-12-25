-- Site tools (25 December 2026): visitor speed, scheduled posts, wording history, headline test, phone alerts, limits for the instant audit and AI writer.
-- Applied 25 December 2026. Only adds things: nothing is dropped or deleted.

-- 1. Speed measured on real visits. Only totals per day, page, device and speed step: nothing about the person.
create table if not exists public.site_vitals (
  day date not null default current_date, page text not null, metric text not null, device text not null, step int not null, n int not null default 1,
  primary key (day, page, metric, device, step));
alter table public.site_vitals enable row level security;
create policy "admin reads vitals" on public.site_vitals for select to authenticated using (admin_can_any(array['analytics','dashboard','weekly']));

create or replace function public.log_vital(p_page text, p_metric text, p_value numeric, p_device text) returns void
language plpgsql security definer set search_path to 'public' as $$
declare s int;
begin
  if p_metric not in ('lcp','inp','cls') or p_device not in ('mobile','desktop') or p_page !~ '^/[A-Za-z0-9/_.-]{0,119}$' or p_value is null or p_value < 0 then return; end if;
  if (select count(*) from public.site_vitals where day = current_date) > 4000 then return; end if;
  -- one step is 100 ms (loading), 20 ms (reaction) or 0.01 (jumping)
  s := least(case p_metric when 'lcp' then ceil(p_value / 100) when 'inp' then ceil(p_value / 20) else ceil(p_value * 100) end, 200)::int;
  insert into public.site_vitals as t (page, metric, device, step) values (p_page, p_metric, p_device, s)
  on conflict (day, page, metric, device, step) do update set n = t.n + 1 where t.n < 100000;
end $$;
revoke all on function public.log_vital(text, text, numeric, text) from public;
grant execute on function public.log_vital(text, text, numeric, text) to anon, authenticated;

-- 2. Scheduled blog posts: published = true with a later publish_at stays hidden until that time.
alter table public.posts add column if not exists publish_at timestamptz;
alter policy "public reads published posts" on public.posts using (published = true and (publish_at is null or publish_at <= now()));

-- 3. Every change of a site setting (page text included) keeps the version before it.
create table if not exists public.settings_history (id bigint generated always as identity primary key, key text not null, value jsonb not null, at timestamptz not null default now(), by_email text);
create index if not exists settings_history_key on public.settings_history (key, id desc);
alter table public.settings_history enable row level security;
create policy "content editors read history" on public.settings_history for select to authenticated using (admin_can_any(array['content','three']));
create or replace function public.keep_setting() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin
  if old.value is distinct from new.value then
    insert into public.settings_history (key, value, by_email) values (old.key, old.value, nullif(auth.jwt() ->> 'email', ''));
  end if;
  return new;
end $$;
revoke all on function public.keep_setting() from public, anon, authenticated;
create trigger settings_keep after update on public.site_settings for each row execute function public.keep_setting();

-- 4. Headline test: seen and clicked, for wording A and B.
create or replace function public.log_event(p_kind text, p_page text, p_source text default 'direct') returns void
language plpgsql security definer set search_path to 'public' as $$
begin
  if p_kind not in ('whatsapp','call','email','form','download','tool','booking','github','seen-a','seen-b','click-a','click-b') or p_page !~ '^/[A-Za-z0-9/_.-]{0,119}$' then return; end if;
  if (select count(*) from public.site_events where day = current_date) > 3000 then return; end if;
  insert into public.site_events as t (kind, page, source) values (p_kind, p_page, left(coalesce(nullif(regexp_replace(lower(p_source), '[^a-z0-9._-]', '', 'g'), ''), 'direct'), 60))
  on conflict (day, kind, page, source) do update set n = t.n + 1 where t.n < 100000;
end $$;

-- 5. Phone alerts. The signing key is made by the push-alert function itself on first use and can only be read with the service role.
create table if not exists public.push_subs (endpoint text primary key check (endpoint ~ '^https://' and length(endpoint) < 1000), user_id uuid not null default auth.uid() references auth.users(id) on delete cascade, label text check (length(label) < 120), created_at timestamptz not null default now());
alter table public.push_subs enable row level security;
create policy "admins manage their own devices" on public.push_subs for all to authenticated using (user_id = (select auth.uid()) and is_admin()) with check (user_id = (select auth.uid()) and is_admin());
create table if not exists public.push_keys (id int primary key default 1 check (id = 1), public_key text not null, private_jwk jsonb not null);
alter table public.push_keys enable row level security;
create policy "no direct access" on public.push_keys for all to anon, authenticated using (false) with check (false);
create table if not exists public.push_log (lead_id uuid primary key, at timestamptz not null default now());
alter table public.push_log enable row level security;
create policy "no direct access" on public.push_log for all to anon, authenticated using (false) with check (false);

create or replace function public.notify_new_lead() returns trigger language plpgsql security definer set search_path to 'public', 'extensions', 'net' as $$
begin
  perform net.http_post(url := 'https://rybdsoprmsxbbbytdhev.supabase.co/functions/v1/lead-alert', headers := '{"Content-Type":"application/json"}'::jsonb, body := jsonb_build_object('id', new.id));
  if exists (select 1 from public.push_subs) then
    perform net.http_post(url := 'https://rybdsoprmsxbbbytdhev.supabase.co/functions/v1/push-alert', headers := '{"Content-Type":"application/json"}'::jsonb, body := jsonb_build_object('id', new.id));
  end if;
  return new;
exception when others then
  return new; -- never block a visitor's enquiry because the alert failed
end $$;

-- 6. Instant website audit and AI writer: how often they were used (hashed address only, deleted after 2 days).
create table if not exists public.tool_usage (id bigint generated always as identity primary key, tool text not null, who text not null, at timestamptz not null default now());
create index if not exists tool_usage_at on public.tool_usage (tool, at desc);
alter table public.tool_usage enable row level security;
create policy "no direct access" on public.tool_usage for all to anon, authenticated using (false) with check (false);
