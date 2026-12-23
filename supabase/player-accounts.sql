-- NOT YET APPLIED. Player accounts + cloud save for Aiko's Quest, and tighter admin binding.
-- Review, then run once in Supabase > SQL Editor. Until then the account panel on /play stays hidden.
-- What it changes on the live database:
--   * public.admins gets a user_id column; admin_row() (used by every admin permission check) matches on that id, not on email
--   * anon/authenticated lose their unused write grants on public.admins and EXECUTE on rls_auto_enable()
--   * new tables game_saves and game_save_history (row level security: a player reads only their own rows)
--   * new functions save_game(), delete_my_account() (a signed-in player deletes their own account), admin_players() (owner only)
--   * an activity-log trigger on public.games
begin;

alter table public.admins add column if not exists user_id uuid references auth.users(id) on delete set null;
update public.admins a set user_id = u.id from auth.users u where lower(u.email) = a.email and a.user_id is null;
-- stop (and undo everything) rather than lock the owner out
do $$ begin
  if not exists (select 1 from public.admins where role = 'owner' and active and user_id is not null) then
    raise exception 'No active owner is linked to a sign-in account. Nothing was changed.';
  end if;
end $$;
create or replace function public.admins_bind() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.user_id is null then select u.id into new.user_id from auth.users u where lower(u.email) = new.email limit 1; end if;
  return new;
end $$;
revoke all on function public.admins_bind() from public, anon, authenticated;
drop trigger if exists admins_bind on public.admins;
create trigger admins_bind before insert on public.admins for each row execute function public.admins_bind();
create or replace function public.admin_row() returns public.admins language sql stable security definer set search_path = 'public' as $$
  select a.* from public.admins a where a.active and a.user_id = auth.uid() limit 1
$$;
revoke insert, update, delete, truncate, references, trigger on public.admins from anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
drop trigger if exists games_activity on public.games;
create trigger games_activity after insert or update or delete on public.games for each row execute function public.log_activity();

create table if not exists public.game_saves (
  user_id uuid not null references auth.users(id) on delete cascade,
  game text not null check (game in ('aikos-quest')),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  rev integer not null default 1,
  updated_at timestamptz not null default now(),
  primary key (user_id, game)
);
create table if not exists public.game_save_history (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  game text not null, data jsonb not null, rev integer not null, saved_at timestamptz not null
);
create index if not exists game_save_history_user on public.game_save_history (user_id, game, id desc);
alter table public.game_saves enable row level security;
alter table public.game_save_history enable row level security;
revoke all on public.game_saves, public.game_save_history from anon, authenticated;
grant select on public.game_saves, public.game_save_history to authenticated;
drop policy if exists "player reads own save" on public.game_saves;
create policy "player reads own save" on public.game_saves for select to authenticated using (user_id = auth.uid());
drop policy if exists "player reads own history" on public.game_save_history;
create policy "player reads own history" on public.game_save_history for select to authenticated using (user_id = auth.uid());

-- all writes go through this; p_base is the revision the device last saw, so an older copy cannot overwrite a newer one
create or replace function public.save_game(p_game text, p_data jsonb, p_base integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.game_saves;
begin
  if uid is null then raise exception 'sign in first'; end if;
  if p_game is distinct from 'aikos-quest' or p_data is null or jsonb_typeof(p_data) <> 'object' or octet_length(p_data::text) > 200000 then
    raise exception 'invalid save'; end if;
  select * into r from public.game_saves where user_id = uid and game = p_game for update;
  if not found then
    insert into public.game_saves (user_id, game, data) values (uid, p_game, p_data) returning * into r;
    return jsonb_build_object('ok', true, 'rev', r.rev, 'updated_at', r.updated_at);
  end if;
  if p_base is distinct from r.rev then
    return jsonb_build_object('ok', false, 'rev', r.rev, 'updated_at', r.updated_at, 'data', r.data);
  end if;
  insert into public.game_save_history (user_id, game, data, rev, saved_at)
    select uid, p_game, r.data, r.rev, r.updated_at
    where not exists (select 1 from public.game_save_history h where h.user_id = uid and h.game = p_game and h.saved_at > now() - interval '10 minutes');
  delete from public.game_save_history where user_id = uid and game = p_game and id not in
    (select id from public.game_save_history where user_id = uid and game = p_game order by id desc limit 10);
  update public.game_saves set data = p_data, rev = r.rev + 1, updated_at = now() where user_id = uid and game = p_game returning * into r;
  return jsonb_build_object('ok', true, 'rev', r.rev, 'updated_at', r.updated_at);
end $$;

create or replace function public.delete_my_account() returns boolean language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then return false; end if;
  if exists (select 1 from public.admins where user_id = uid) then raise exception 'Admin accounts cannot be deleted here'; end if;
  delete from auth.users where id = uid;
  return true;
end $$;

create or replace function public.admin_players() returns table (email text, name text, joined timestamptz, last_sign_in timestamptz, verified boolean, level text, saved_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select u.email::text, u.raw_user_meta_data ->> 'name', u.created_at, u.last_sign_in_at, u.email_confirmed_at is not null, s.data ->> 'level', s.updated_at
  from auth.users u left join public.game_saves s on s.user_id = u.id and s.game = 'aikos-quest'
  where public.is_owner() and not exists (select 1 from public.admins a where a.user_id = u.id)
  order by u.created_at desc limit 200
$$;
revoke all on function public.save_game(text, jsonb, integer), public.delete_my_account(), public.admin_players() from public, anon;
grant execute on function public.save_game(text, jsonb, integer), public.delete_my_account(), public.admin_players() to authenticated;

commit;
