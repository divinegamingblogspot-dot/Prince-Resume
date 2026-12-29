-- Admin "growth" tools (migration admin_growth, 25 December 2026): visitor actions, money page, repeat invoices, Google search numbers,
-- site health, private backups and the daily jobs. Safe to run twice.

-- 1. what visitors do (counted per day, no names, no addresses)
create table if not exists public.site_events (
  day date not null default current_date,
  kind text not null check (kind in ('whatsapp','call','email','form','download','tool','booking','github')),
  page text not null check (char_length(page) between 1 and 120),
  source text not null default 'direct' check (char_length(source) <= 60),
  n integer not null default 1,
  primary key (day, kind, page, source)
);
alter table public.site_events enable row level security;
drop policy if exists "admin reads events" on public.site_events;
create policy "admin reads events" on public.site_events for select to authenticated using (public.admin_can_any(array['analytics','dashboard','weekly']));
create or replace function public.log_event(p_kind text, p_page text, p_source text default 'direct') returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_kind not in ('whatsapp','call','email','form','download','tool','booking','github') or p_page !~ '^/[A-Za-z0-9/_.-]{0,119}$' then return; end if;
  if (select count(*) from public.site_events where day = current_date) > 3000 then return; end if;   -- a flood cannot fill the table
  insert into public.site_events as t (kind, page, source) values (p_kind, p_page, left(coalesce(nullif(regexp_replace(lower(p_source), '[^a-z0-9._-]', '', 'g'), ''), 'direct'), 60))
  on conflict (day, kind, page, source) do update set n = t.n + 1 where t.n < 100000;
end $$;
revoke all on function public.log_event(text, text, text) from public;
grant execute on function public.log_event(text, text, text) to anon, authenticated;

-- 2. expenses and repeat invoices
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  spent_on date not null default current_date,
  title text not null check (char_length(title) between 1 and 160),
  category text not null default 'Other' check (char_length(category) <= 40),
  amount numeric not null check (amount >= 0 and amount < 100000000),
  currency text not null default 'INR' check (currency in ('INR','EUR','USD','GBP','AED')),
  note text check (char_length(note) <= 500),
  created_at timestamptz not null default now()
);
alter table public.expenses enable row level security;
drop policy if exists "admin all expenses" on public.expenses;
create policy "admin all expenses" on public.expenses for all to authenticated using (public.admin_can('clients')) with check (public.admin_can('clients'));
drop trigger if exists log_expenses on public.expenses;
create trigger log_expenses after insert or update or delete on public.expenses for each row execute function public.log_activity();

alter table public.invoices add column if not exists repeat_every text not null default 'none' check (repeat_every in ('none','monthly','quarterly','yearly'));
alter table public.invoices add column if not exists repeat_next date;
alter table public.invoices add column if not exists repeat_of uuid references public.invoices(id) on delete set null;
-- makes a DRAFT copy on the due day; nothing is ever sent to a client by itself
create or replace function public.make_repeat_invoices() returns integer language plpgsql security definer set search_path = public as $$
declare r record; made int := 0; step interval; gap int;
begin
  for r in select i.* from public.invoices i left join public.clients c on c.id = i.client_id
           where i.repeat_every <> 'none' and i.repeat_next is not null and i.repeat_next <= current_date and (c.id is null or (c.deleted_at is null and c.status = 'active')) for update of i loop
    step := case r.repeat_every when 'monthly' then interval '1 month' when 'quarterly' then interval '3 months' else interval '1 year' end;
    gap := coalesce(greatest(0, least(60, r.due_on - r.created_at::date)), 7);
    insert into public.invoices (client_id, title, amount, currency, status, due_on, repeat_of)
      values (r.client_id, left(regexp_replace(r.title, ' \([A-Z][a-z]{2} \d{4}\)$', '') || ' (' || to_char(r.repeat_next, 'Mon YYYY') || ')', 200), r.amount, r.currency, 'draft', r.repeat_next + gap, r.id);
    update public.invoices set repeat_next = (r.repeat_next + step)::date where id = r.id; made := made + 1;
  end loop;
  return made;
end $$;
revoke all on function public.make_repeat_invoices() from public, anon, authenticated;

-- 3. Google search numbers (from Search Console, by file or by connection)
create table if not exists public.search_stats (
  period_end date not null, kind text not null check (kind in ('query','page')), label text not null check (char_length(label) between 1 and 300),
  clicks integer not null default 0, impressions integer not null default 0, position numeric not null default 0,
  primary key (period_end, kind, label)
);
alter table public.search_stats enable row level security;
drop policy if exists "admin all search stats" on public.search_stats;
create policy "admin all search stats" on public.search_stats for all to authenticated using (public.admin_can('analytics')) with check (public.admin_can('analytics'));

-- 4. job settings and results. The job key lets the database call the daily-jobs function; nobody can read it through the API.
create table if not exists public.admin_prefs (key text primary key check (char_length(key) <= 40), value jsonb not null, updated_at timestamptz not null default now());
alter table public.admin_prefs enable row level security;
drop policy if exists "owner prefs" on public.admin_prefs;
create policy "owner prefs" on public.admin_prefs for all to authenticated using (public.is_owner() and key <> 'job_key') with check (public.is_owner() and key <> 'job_key');
insert into public.admin_prefs (key, value) values ('job_key', to_jsonb(encode(extensions.gen_random_bytes(24), 'hex'))) on conflict (key) do nothing;
insert into public.admin_prefs (key, value) values ('jobs', '{"reminders": true, "backup": true, "links": true}'::jsonb) on conflict (key) do nothing;
create table if not exists public.job_runs (id bigint generated always as identity primary key, at timestamptz not null default now(), job text not null, ok boolean not null, summary jsonb not null default '{}'::jsonb);
alter table public.job_runs enable row level security;
drop policy if exists "owner reads job runs" on public.job_runs;
create policy "owner reads job runs" on public.job_runs for select to authenticated using (public.is_owner());
insert into storage.buckets (id, name, public) values ('backups', 'backups', false) on conflict (id) do nothing;
drop policy if exists "owner reads backups" on storage.objects;
create policy "owner reads backups" on storage.objects for select to authenticated using (bucket_id = 'backups' and public.is_owner());

create or replace function public.call_job(p_job text) returns void language plpgsql security definer set search_path = public as $$
begin
  perform net.http_post(url := 'https://rybdsoprmsxbbbytdhev.supabase.co/functions/v1/daily-jobs',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-job-key', (select value #>> '{}' from public.admin_prefs where key = 'job_key')),
    body := jsonb_build_object('job', p_job), timeout_milliseconds := 120000);
end $$;
revoke all on function public.call_job(text) from public, anon, authenticated;

select cron.unschedule(jobid) from cron.job where jobname in ('repeat-invoices','follow-up-reminders','weekly-summary','weekly-backup','weekly-links','search-console');
select cron.schedule('repeat-invoices', '40 2 * * *', 'select public.make_repeat_invoices()');            -- 08:10 IST
select cron.schedule('follow-up-reminders', '0 3 * * *', $c$select public.call_job('reminders')$c$);      -- 08:30 IST
-- the weekly summary replaced the older weekly-digest function, so only one email goes out
select cron.unschedule(jobid) from cron.job where jobname = 'weekly-digest';
select cron.schedule('weekly-summary', '30 3 * * 1', $c$select public.call_job('weekly')$c$);       -- Monday 09:00 IST
select cron.schedule('search-console', '20 3 * * *', $c$select public.call_job('search')$c$);
select cron.schedule('weekly-backup', '0 21 * * 6', $c$select public.call_job('backup')$c$);              -- Sunday 02:30 IST
select cron.schedule('weekly-links', '30 21 * * 6', $c$select public.call_job('links')$c$);
