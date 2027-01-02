-- Gali Monsters (games/gali-monsters): cloud saves, the ranked season and Toli for signed-in players.
-- APPLIED to the live project on 2027-01-02 (migration gali_monsters_cloud_saves_ranked_toli). Reference copy.
-- What it changes:
--   * game_saves and save_game() also accept 'gali-monsters'. Existing saves, rights and policies stay as they are
--   * new tables gali_ranks, gali_tolis, gali_toli_members, gali_toli_tries. Nobody can read or write them directly, only through the functions below
--   * new functions gali_rank_report/table/shadows, gali_toli_get/create/join/leave/hit, and gali_admin_list/do for the admin page
--   * one row in public.games, only if it is missing, and its line under the game if that still says 206 or 256 monsters
-- It is safe to run twice. Match results come from the players' own phones, so the limits below slow a cheater down but cannot stop one:
-- take somebody off the table in Admin > Games > Gali Monsters > Online.
begin;
alter table public.game_saves drop constraint if exists game_saves_game_check;
alter table public.game_saves add constraint game_saves_game_check check (game in ('aikos-quest', 'gali-monsters'));
create or replace function public.save_game(p_game text, p_data jsonb, p_base integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); r public.game_saves;
begin
  if uid is null then raise exception 'sign in first'; end if;
  if p_game is null or p_game not in ('aikos-quest', 'gali-monsters') or p_data is null or jsonb_typeof(p_data) <> 'object' or octet_length(p_data::text) > 200000 then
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
insert into public.games (slug, title, tagline, enabled, featured, coming_soon, sort, speed, max_score, config, category)
values ('gali-monsters', 'Gali Monsters', 'Catch 300 monsters in an Indian gali, by day and by night.', true, false, false, 2, 1, 200000, '{}', '3d')
on conflict (slug) do nothing;
update public.games set tagline = 'Catch 300 monsters in an Indian gali, by day and by night.' where slug = 'gali-monsters' and tagline ~ '206|256';

-- ---------- small helpers
create or replace function public.gali_name(p text, p_len integer, p_else text) returns text language sql immutable set search_path = '' as $$
  select coalesce(nullif(left(btrim(regexp_replace(regexp_replace(coalesce(p, ''), '[<>&"''`\\/{}|[:cntrl:]]', '', 'g'), '\s+', ' ', 'g')), p_len), ''), p_else)
$$;
create or replace function public.gali_today() returns date language sql stable set search_path = '' as $$ select (now() at time zone 'Asia/Kolkata')::date $$;
create or replace function public.gali_week() returns date language sql stable set search_path = '' as $$ select date_trunc('week', now() at time zone 'Asia/Kolkata')::date $$;
revoke all on function public.gali_name(text, integer, text), public.gali_today(), public.gali_week() from public, anon, authenticated;

-- ---------- the ranked season: one row for each player and month
create table if not exists public.gali_ranks (
  user_id uuid not null references auth.users(id) on delete cascade,
  season text not null check (season ~ '^\d{4}-\d{2}$'),
  points integer not null default 0 check (points >= 0),
  wins integer not null default 0, losses integer not null default 0, streak integer not null default 0,
  name text not null default 'Dost' check (char_length(name) <= 14),
  team jsonb not null default '[]' check (jsonb_typeof(team) = 'array' and octet_length(team::text) <= 6000),
  day date not null default current_date, played integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, season)
);
create index if not exists gali_ranks_top on public.gali_ranks (season, points desc, updated_at);
alter table public.gali_ranks enable row level security;
revoke all on public.gali_ranks from anon, authenticated;

create or replace function public.gali_rank_report(p_win boolean, p_kind text, p_vs integer, p_name text, p_team jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); s text := to_char(public.gali_today(), 'YYYY-MM'); r public.gali_ranks; d integer; n integer; fl integer; live boolean := p_kind = 'live'; old integer; t jsonb;
begin
  if uid is null then raise exception 'sign in first'; end if;
  if p_win is null or p_kind is null or p_kind not in ('live', 'ghost') then raise exception 'invalid match'; end if;
  t := case when jsonb_typeof(p_team) = 'array' and jsonb_array_length(p_team) between 1 and 6 and octet_length(p_team::text) <= 6000 then p_team else '[]'::jsonb end;
  select * into r from public.gali_ranks where user_id = uid and season = s for update;
  if not found then
    select points into old from public.gali_ranks where user_id = uid and season < s order by season desc limit 1;
    insert into public.gali_ranks (user_id, season, points, day, updated_at) values (uid, s, floor(coalesce(old, 0) * 0.4), public.gali_today(), now() - interval '1 hour')
      on conflict (user_id, season) do nothing;
    select * into r from public.gali_ranks where user_id = uid and season = s for update;
  end if;
  if r.updated_at > now() - interval '25 seconds' then return jsonb_build_object('ok', false, 'why', 'Too quick. This match did not count'); end if;
  if r.day = public.gali_today() and r.played >= 80 then return jsonb_build_object('ok', false, 'why', 'Eighty matches today is enough. Come back tomorrow'); end if;
  d := greatest(-8, least(8, round((coalesce(p_vs, r.points) - r.points) / 60.0)::integer));
  n := case when live and p_win then 26 + least(6, r.streak) + d when live then -16 + d when p_win then 10 else -6 end;
  fl := case when r.points >= 2500 then 2500 when r.points >= 1800 then 1800 when r.points >= 1200 then 1200 when r.points >= 700 then 700 when r.points >= 300 then 300 else 0 end;
  update public.gali_ranks set points = greatest(fl, r.points + n), wins = wins + case when p_win then 1 else 0 end, losses = losses + case when p_win then 0 else 1 end,
    streak = case when p_win then streak + 1 else 0 end, name = public.gali_name(p_name, 14, 'Dost'), team = t,
    played = case when day = public.gali_today() then played + 1 else 1 end, day = public.gali_today(), updated_at = now()
    where user_id = uid and season = s returning * into r;
  return jsonb_build_object('ok', true, 'season', s, 'points', r.points, 'wins', r.wins, 'losses', r.losses, 'streak', r.streak,
    'place', (select count(*) + 1 from public.gali_ranks q where q.season = s and q.points > r.points));
end $$;

/* the table is open to everyone, signed in or not. It shows names and points, never who a player is */
create or replace function public.gali_rank_table(p_limit integer) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid(); s text := to_char(public.gali_today(), 'YYYY-MM'); rows jsonb; me jsonb;
begin
  select coalesce(jsonb_agg(jsonb_build_object('name', q.name, 'points', q.points, 'wins', q.wins, 'losses', q.losses, 'you', q.user_id = uid) order by q.points desc, q.updated_at), '[]') into rows
    from (select * from public.gali_ranks where season = s and wins + losses > 0 order by points desc, updated_at limit greatest(1, least(100, coalesce(p_limit, 50)))) q;
  select jsonb_build_object('season', r.season, 'points', r.points, 'wins', r.wins, 'losses', r.losses, 'streak', r.streak,
    'place', (select count(*) + 1 from public.gali_ranks q where q.season = s and q.points > r.points)) into me from public.gali_ranks r where r.user_id = uid and r.season = s;
  return jsonb_build_object('season', s, 'rows', rows, 'me', me);
end $$;

/* teams to practise against when nobody is online: the nearest players this month */
create or replace function public.gali_rank_shadows() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid(); s text := to_char(public.gali_today(), 'YYYY-MM'); p integer;
begin
  if uid is null then raise exception 'sign in first'; end if;
  select points into p from public.gali_ranks where user_id = uid and season = s;
  return (select coalesce(jsonb_agg(jsonb_build_object('name', q.name, 'points', q.points, 'team', q.team)), '[]') from
    (select name, points, team from public.gali_ranks where season = s and user_id <> uid and jsonb_array_length(team) > 0 order by abs(points - coalesce(p, 0)) limit 12) q);
end $$;

-- ---------- Toli: up to ten friends, one code, one giant a week
create table if not exists public.gali_tolis (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z2-9]{6}$'),
  name text not null check (char_length(name) between 3 and 18),
  color smallint not null default 0 check (color between 0 and 7),
  icon smallint not null default 0 check (icon between 0 and 7),
  owner uuid references auth.users(id) on delete set null,
  wins integer not null default 0, won_week date,
  created_at timestamptz not null default now()
);
create table if not exists public.gali_toli_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  toli_id uuid not null references public.gali_tolis(id) on delete cascade,
  name text not null default 'Dost' check (char_length(name) <= 14),
  mon text not null default 'chaiku' check (mon ~ '^[a-z0-9_]{2,24}$'),
  lv smallint not null default 1 check (lv between 1 and 100),
  week date not null default current_date, dmg integer not null default 0, total bigint not null default 0,
  joined_at timestamptz not null default now()
);
/* the three tries a day belong to the player, not to the Toli, so leaving and joining again does not bring them back */
create table if not exists public.gali_toli_tries (
  user_id uuid primary key references auth.users(id) on delete cascade,
  day date not null, hits smallint not null default 0, moves smallint not null default 0
);
create index if not exists gali_toli_members_toli on public.gali_toli_members (toli_id);
alter table public.gali_tolis enable row level security;
alter table public.gali_toli_members enable row level security;
alter table public.gali_toli_tries enable row level security;
revoke all on public.gali_tolis, public.gali_toli_members, public.gali_toli_tries from anon, authenticated;

create or replace function public.gali_toli_get() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid(); t public.gali_tolis;
begin
  if uid is null then raise exception 'sign in first'; end if;
  select q.* into t from public.gali_tolis q join public.gali_toli_members m on m.toli_id = q.id where m.user_id = uid;
  if not found then return jsonb_build_object('toli', null); end if;
  return jsonb_build_object('wins', t.wins, 'toli', jsonb_build_object('code', t.code, 'name', t.name, 'c', t.color, 'i', t.icon, 'won', coalesce(t.won_week = public.gali_week(), false)),
    'members', (select jsonb_agg(jsonb_build_object('name', m.name, 'mon', m.mon, 'lv', m.lv, 'week', to_char(m.week, 'YYYY-MM-DD'), 'dmg', m.dmg, 'total', m.total, 'you', m.user_id = uid, 'boss', coalesce(m.user_id = t.owner, false)) order by m.joined_at)
      from public.gali_toli_members m where m.toli_id = t.id));
end $$;

create or replace function public.gali_toli_move(p_uid uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  insert into public.gali_toli_tries as q (user_id, day, moves) values (p_uid, public.gali_today(), 1)
    on conflict (user_id) do update set moves = case when q.day = excluded.day then q.moves + 1 else 1 end, hits = case when q.day = excluded.day then q.hits else 0 end, day = excluded.day
    returning moves into n;
  return n <= 12;
end $$;
revoke all on function public.gali_toli_move(uuid) from public, anon, authenticated;

create or replace function public.gali_toli_create(p_toli text, p_color integer, p_icon integer, p_name text, p_mon text, p_lv integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); n text := public.gali_name(p_toli, 18, ''); a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i uuid; k integer;
begin
  if uid is null then raise exception 'sign in first'; end if;
  if char_length(n) < 3 then return jsonb_build_object('ok', false, 'why', 'Use at least three letters'); end if;
  if exists (select 1 from public.gali_toli_members where user_id = uid) then return jsonb_build_object('ok', false, 'why', 'You are already in a Toli'); end if;
  if not public.gali_toli_move(uid) then return jsonb_build_object('ok', false, 'why', 'Too many changes today. Try again tomorrow'); end if;
  for k in 1..8 loop
    select string_agg(substr(a, 1 + floor(random() * 32)::integer, 1), '') into c from generate_series(1, 6);
    insert into public.gali_tolis (code, name, color, icon, owner) values (c, n, greatest(0, least(7, coalesce(p_color, 0))), greatest(0, least(7, coalesce(p_icon, 0))), uid)
      on conflict (code) do nothing returning id into i;
    exit when i is not null;
  end loop;
  if i is null then raise exception 'no free code'; end if;
  insert into public.gali_toli_members (user_id, toli_id, name, mon, lv, week) values (uid, i, public.gali_name(p_name, 14, 'Dost'), case when p_mon ~ '^[a-z0-9_]{2,24}$' then p_mon else 'chaiku' end, greatest(1, least(100, coalesce(p_lv, 1))), public.gali_week());
  return jsonb_build_object('ok', true, 'code', c);
end $$;

create or replace function public.gali_toli_join(p_code text, p_name text, p_mon text, p_lv integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); t public.gali_tolis;
begin
  if uid is null then raise exception 'sign in first'; end if;
  if exists (select 1 from public.gali_toli_members where user_id = uid) then return jsonb_build_object('ok', false, 'why', 'You are already in a Toli'); end if;
  /* counts wrong codes too, so nobody can guess their way into a group */
  if not public.gali_toli_move(uid) then return jsonb_build_object('ok', false, 'why', 'Too many changes today. Try again tomorrow'); end if;
  select * into t from public.gali_tolis where code = upper(btrim(coalesce(p_code, ''))) for update;
  if not found then return jsonb_build_object('ok', false, 'why', 'No Toli has that code'); end if;
  if (select count(*) from public.gali_toli_members where toli_id = t.id) >= 10 then return jsonb_build_object('ok', false, 'why', 'That Toli is full'); end if;
  insert into public.gali_toli_members (user_id, toli_id, name, mon, lv, week) values (uid, t.id, public.gali_name(p_name, 14, 'Dost'), case when p_mon ~ '^[a-z0-9_]{2,24}$' then p_mon else 'chaiku' end, greatest(1, least(100, coalesce(p_lv, 1))), public.gali_week());
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.gali_toli_leave() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); i uuid; nx uuid;
begin
  if uid is null then raise exception 'sign in first'; end if;
  select toli_id into i from public.gali_toli_members where user_id = uid;
  if i is null then return jsonb_build_object('ok', true); end if;
  perform 1 from public.gali_tolis where id = i for update;
  delete from public.gali_toli_members where user_id = uid;
  select user_id into nx from public.gali_toli_members where toli_id = i order by joined_at limit 1;
  if nx is null then delete from public.gali_tolis where id = i;
  else update public.gali_tolis set owner = nx where id = i and (owner = uid or owner is null); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.gali_toli_hit(p_dmg integer, p_name text, p_mon text, p_lv integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); w date := public.gali_week(); t public.gali_tolis; i uuid; h integer; n integer; total integer;
begin
  if uid is null then raise exception 'sign in first'; end if;
  select toli_id into i from public.gali_toli_members where user_id = uid;
  if i is null then return jsonb_build_object('ok', false, 'why', 'You are not in a Toli'); end if;
  select * into t from public.gali_tolis where id = i for update;
  insert into public.gali_toli_tries as q (user_id, day, hits) values (uid, public.gali_today(), 1)
    on conflict (user_id) do update set hits = case when q.day = excluded.day then q.hits + 1 else 1 end, moves = case when q.day = excluded.day then q.moves else 0 end, day = excluded.day
    returning hits into h;
  if h > 3 then return jsonb_build_object('ok', false, 'why', 'That was your third try today. Come back tomorrow'); end if;
  p_dmg := greatest(0, least(3000, coalesce(p_dmg, 0)));
  update public.gali_toli_members m set dmg = case when m.week = w then m.dmg else 0 end + p_dmg, total = m.total + p_dmg, week = w,
    name = public.gali_name(p_name, 14, 'Dost'), mon = case when p_mon ~ '^[a-z0-9_]{2,24}$' then p_mon else m.mon end, lv = greatest(1, least(100, coalesce(p_lv, m.lv))) where m.user_id = uid;
  select count(*), coalesce(sum(case when week = w then dmg else 0 end), 0) into n, total from public.gali_toli_members where toli_id = i;
  /* the same sum as giantHp() in js/saath.js */
  if total >= 3500 * greatest(3, n) and t.won_week is distinct from w then update public.gali_tolis set wins = wins + 1, won_week = w where id = i; end if;
  return jsonb_build_object('ok', true, 'left', 3 - h);
end $$;

-- ---------- for the admin page: see the table and the groups, and tidy bad names or cheaters
create or replace function public.gali_admin_list() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.admin_can_any(array['games']) then raise exception 'not allowed'; end if;
  return jsonb_build_object('season', to_char(public.gali_today(), 'YYYY-MM'),
    'ranks', (select coalesce(jsonb_agg(jsonb_build_object('id', q.user_id, 'name', q.name, 'points', q.points, 'wins', q.wins, 'losses', q.losses, 'at', q.updated_at) order by q.points desc), '[]')
      from (select * from public.gali_ranks where season = to_char(public.gali_today(), 'YYYY-MM') order by points desc limit 50) q),
    'tolis', (select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'name', q.name, 'wins', q.wins, 'members', q.n, 'at', q.created_at) order by q.wins desc, q.n desc), '[]')
      from (select t.*, (select count(*) from public.gali_toli_members m where m.toli_id = t.id) n from public.gali_tolis t order by t.wins desc, t.created_at desc limit 50) q));
end $$;
create or replace function public.gali_admin_do(p_what text, p_id uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if not public.admin_can_any(array['games']) then raise exception 'not allowed'; end if;
  if p_what = 'rank_name' then update public.gali_ranks set name = 'Dost' where user_id = p_id; update public.gali_toli_members set name = 'Dost' where user_id = p_id;
  elsif p_what = 'rank_remove' then delete from public.gali_ranks where user_id = p_id and season = to_char(public.gali_today(), 'YYYY-MM');
  elsif p_what = 'toli_name' then update public.gali_tolis set name = 'Toli' where id = p_id;
  elsif p_what = 'toli_remove' then delete from public.gali_tolis where id = p_id;
  else raise exception 'unknown action'; end if;
  return true;
end $$;
revoke all on function public.gali_admin_list(), public.gali_admin_do(text, uuid) from public, anon;
grant execute on function public.gali_admin_list(), public.gali_admin_do(text, uuid) to authenticated;

revoke all on function public.gali_rank_report(boolean, text, integer, text, jsonb), public.gali_rank_table(integer), public.gali_rank_shadows(), public.gali_toli_get(),
  public.gali_toli_create(text, integer, integer, text, text, integer), public.gali_toli_join(text, text, text, integer), public.gali_toli_leave(), public.gali_toli_hit(integer, text, text, integer) from public, anon, authenticated;
grant execute on function public.gali_rank_table(integer) to anon, authenticated;
grant execute on function public.gali_rank_report(boolean, text, integer, text, jsonb), public.gali_rank_shadows(), public.gali_toli_get(),
  public.gali_toli_create(text, integer, integer, text, text, integer), public.gali_toli_join(text, text, text, integer), public.gali_toli_leave(), public.gali_toli_hit(integer, text, text, integer) to authenticated;
commit;
