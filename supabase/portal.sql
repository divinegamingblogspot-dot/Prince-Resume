-- marketerr: client portal. A private status page per client, opened with a long secret link: /portal?t=<token>
-- (Already applied to the marketerr project on 2026-12-15.) Run ONCE in Supabase > SQL Editor (safe to run again). Uses the same public.is_admin() as the rest of the admin.
-- Visitors can never list or read the table: they only call portal_get(token) and portal_decide(...) below.

create table if not exists public.portals (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  token       text not null unique default (replace(gen_random_uuid()::text, '-', '') || substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)),
  client_id   uuid references public.clients(id) on delete set null,
  client_name text check (char_length(client_name) <= 120),
  title       text not null check (char_length(title) between 1 and 160),
  status      text not null default 'planning' check (status in ('planning','in_progress','review','delivered','paused')),
  progress    integer not null default 0 check (progress between 0 and 100),
  summary     text check (char_length(summary) <= 1000),
  milestones  jsonb not null default '[]'::jsonb check (jsonb_typeof(milestones) = 'array' and jsonb_array_length(milestones) <= 30),
  updates     jsonb not null default '[]'::jsonb check (jsonb_typeof(updates) = 'array' and jsonb_array_length(updates) <= 60),
  files       jsonb not null default '[]'::jsonb check (jsonb_typeof(files) = 'array' and jsonb_array_length(files) <= 30),
  approvals   jsonb not null default '[]'::jsonb check (jsonb_typeof(approvals) = 'array' and jsonb_array_length(approvals) <= 20),
  show_invoices boolean not null default true,
  published   boolean not null default false
);

create or replace function public.portals_touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists portals_touch on public.portals;
create trigger portals_touch before update on public.portals for each row execute function public.portals_touch();

alter table public.portals enable row level security;
drop policy if exists "admin manages portals" on public.portals;
create policy "admin manages portals" on public.portals
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
-- (no policy for anon: the table cannot be read directly by visitors)

-- Read one portal by its secret token. Returns null when the link is wrong or the portal is not published.
create or replace function public.portal_get(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r public.portals; inv jsonb := '[]'::jsonb;
begin
  if p_token is null or char_length(p_token) < 30 then return null; end if;
  select * into r from public.portals where token = p_token and published = true;
  if not found then return null; end if;
  if r.show_invoices and r.client_id is not null then
    select coalesce(jsonb_agg(jsonb_build_object('title', i.title, 'amount', i.amount, 'currency', i.currency, 'status', i.status, 'due_on', i.due_on, 'paid_on', i.paid_on) order by i.created_at desc), '[]'::jsonb)
      into inv from public.invoices i where i.client_id = r.client_id and i.status in ('sent','paid','overdue');
  end if;
  return jsonb_build_object('title', r.title, 'client_name', r.client_name, 'status', r.status, 'progress', r.progress, 'summary', r.summary,
    'milestones', r.milestones, 'updates', r.updates, 'files', r.files, 'approvals', r.approvals, 'invoices', inv, 'updated_at', r.updated_at);
end $$;

-- The client answers one approval request: 'approved' or 'changes' (with an optional note). Only items still 'waiting' can be answered.
create or replace function public.portal_decide(p_token text, p_item text, p_decision text, p_note text default null) returns boolean
language plpgsql security definer set search_path = '' as $$
declare r public.portals; found_item boolean; newarr jsonb;
begin
  if p_token is null or char_length(p_token) < 30 or p_decision not in ('approved','changes') or p_item is null or char_length(p_item) > 80 then return false; end if;
  select * into r from public.portals where token = p_token and published = true for update;
  if not found then return false; end if;
  select bool_or(a->>'id' = p_item and coalesce(a->>'status','waiting') = 'waiting') into found_item from jsonb_array_elements(r.approvals) a;
  if not coalesce(found_item, false) then return false; end if;
  select jsonb_agg(case when a->>'id' = p_item and coalesce(a->>'status','waiting') = 'waiting'
      then a || jsonb_build_object('status', p_decision, 'note', left(coalesce(p_note, ''), 500), 'decided_at', now()) else a end order by ord)
    into newarr from jsonb_array_elements(r.approvals) with ordinality as t(a, ord);
  update public.portals set approvals = coalesce(newarr, '[]'::jsonb) where id = r.id;
  return true;
end $$;

revoke all on function public.portal_get(text) from public;
revoke all on function public.portal_decide(text, text, text, text) from public;
grant execute on function public.portal_get(text) to anon, authenticated;
grant execute on function public.portal_decide(text, text, text, text) to anon, authenticated;
