-- Gift codes, player mail and anonymous progress counters for Aiko's Quest. Reference copy of migration "game_tools" (2026-12-24).
-- Only adds things, except admin_players(), which gets more columns. Admin access follows the existing 'games' permission.
create table if not exists public.game_codes (
  code text primary key check (code ~ '^[A-Z0-9-]{4,24}$'),
  reward jsonb not null check (jsonb_typeof(reward) = 'object' and octet_length(reward::text) <= 400),
  note text not null default '' check (char_length(note) <= 120),
  max_uses integer not null default 0 check (max_uses between 0 and 1000000), -- 0 = no limit
  uses integer not null default 0,
  active boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.game_code_uses (
  code text not null references public.game_codes(code) on delete cascade,
  who text not null, used_at timestamptz not null default now(), primary key (code, who)
);
create table if not exists public.game_code_tries (id bigint generated always as identity primary key, ip text not null, tried_at timestamptz not null default now());
create index if not exists game_code_tries_at on public.game_code_tries (tried_at);
create table if not exists public.game_mail (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade, -- empty = everyone
  title text not null check (char_length(title) between 1 and 80),
  body text not null default '' check (char_length(body) <= 400),
  reward jsonb not null default '{}' check (jsonb_typeof(reward) = 'object' and octet_length(reward::text) <= 400),
  created_at timestamptz not null default now(), expires_at timestamptz
);
create index if not exists game_mail_user on public.game_mail (user_id);
create table if not exists public.game_steps (
  game text not null references public.games(slug) on update cascade on delete cascade,
  day date not null default ((now() at time zone 'Asia/Kolkata')::date),
  step text not null, n integer not null default 0, primary key (game, day, step)
);
alter table public.game_codes enable row level security;
alter table public.game_code_uses enable row level security;
alter table public.game_code_tries enable row level security;
alter table public.game_mail enable row level security;
alter table public.game_steps enable row level security;
revoke all on public.game_codes, public.game_code_uses, public.game_code_tries, public.game_mail, public.game_steps from anon, authenticated;
grant select, insert, update, delete on public.game_codes, public.game_mail to authenticated;
grant select on public.game_code_uses, public.game_steps to authenticated;
create policy "admin manages codes" on public.game_codes for all to authenticated using (public.admin_can_any(array['games'])) with check (public.admin_can_any(array['games']));
create policy "admin reads code uses" on public.game_code_uses for select to authenticated using (public.admin_can_any(array['games']));
create policy "admin manages mail" on public.game_mail for all to authenticated using (public.admin_can_any(array['games'])) with check (public.admin_can_any(array['games']));
create policy "admin reads steps" on public.game_steps for select to authenticated using (public.admin_can_any(array['games']));

-- one use per player (account, or device when signed out). The same player gets the same answer again, so a lost
-- connection never eats a code; the game's save remembers that it was already paid out.
create or replace function public.redeem_code(p_code text, p_device text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare c public.game_codes; k text := upper(btrim(coalesce(p_code, ''))); v_who text; v_ip text; h json;
begin
  if auth.uid() is not null then v_who := 'u:' || auth.uid();
  elsif p_device ~ '^[0-9a-f]{24}$' then v_who := 'd:' || p_device;
  else return jsonb_build_object('ok', false, 'why', 'none'); end if;
  begin h := nullif(current_setting('request.headers', true), '')::json; exception when others then h := null; end;
  v_ip := md5(coalesce(h ->> 'cf-connecting-ip', split_part(h ->> 'x-forwarded-for', ',', 1), 'none') || '|codes');
  if (select count(*) from public.game_code_tries t where t.ip = v_ip and t.tried_at > now() - interval '10 minutes') >= 12
    or (select count(*) from public.game_code_tries t where t.tried_at > now() - interval '1 minute') >= 120 then
    return jsonb_build_object('ok', false, 'why', 'slow'); end if;
  select * into c from public.game_codes g where g.code = k for update;
  if not found or not c.active then
    delete from public.game_code_tries t where t.tried_at < now() - interval '1 day';
    insert into public.game_code_tries (ip) values (v_ip);
    return jsonb_build_object('ok', false, 'why', 'none'); end if;
  if exists (select 1 from public.game_code_uses u where u.code = k and u.who = v_who) then return jsonb_build_object('ok', true, 'reward', c.reward, 'again', true); end if;
  if c.expires_at is not null and c.expires_at < now() then return jsonb_build_object('ok', false, 'why', 'expired'); end if;
  if c.max_uses > 0 and c.uses >= c.max_uses then return jsonb_build_object('ok', false, 'why', 'gone'); end if;
  insert into public.game_code_uses (code, who) values (k, v_who);
  update public.game_codes g set uses = g.uses + 1 where g.code = k;
  return jsonb_build_object('ok', true, 'reward', c.reward);
end $$;

-- presents for this player, and the ones for everyone
create or replace function public.my_mail() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'title', m.title, 'body', m.body, 'reward', m.reward) order by m.id desc), '[]'::jsonb)
  from (select * from public.game_mail g where (g.user_id is null or g.user_id = auth.uid()) and (g.expires_at is null or g.expires_at > now())
        and g.created_at > now() - interval '180 days' order by g.id desc limit 30) m
$$;

-- counts how often a step was reached. No player, device or address is stored.
create or replace function public.log_step(p_game text, p_step text) returns void language sql security definer set search_path = '' as $$
  insert into public.game_steps as t (game, step, n)
  select g.slug, p_step, 1 from public.games g where g.slug = p_game and g.enabled and p_step ~ '^(start|fell|ch([1-9]|1[0-9]|2[0-4])|lv(5|10|20|30|50)|min(1|5|10|20|30|60)|(abyss|raid|arena|rush|spar|domain|shop|wish|code))$'
  on conflict (game, day, step) do update set n = t.n + 1 where t.n < 1000000
$$;

drop function if exists public.admin_players();
create function public.admin_players() returns table (id uuid, email text, name text, joined timestamptz, last_sign_in timestamptz, verified boolean, level text, chapter text, stardust text, friends integer, saved_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select u.id, u.email::text, u.raw_user_meta_data ->> 'name', u.created_at, u.last_sign_in_at, u.email_confirmed_at is not null, s.data ->> 'level', s.data ->> 'quest',
    s.data -> 'gacha' ->> 'dust', case when jsonb_typeof(s.data -> 'gacha' -> 'roster') = 'object' then (select count(*)::int from jsonb_object_keys(s.data -> 'gacha' -> 'roster')) end, s.updated_at
  from auth.users u left join public.game_saves s on s.user_id = u.id and s.game = 'aikos-quest'
  where public.is_owner() and not exists (select 1 from public.admins a where a.user_id = u.id)
  order by u.created_at desc limit 200
$$;
revoke all on function public.redeem_code(text, text), public.my_mail(), public.log_step(text, text), public.admin_players() from public, anon, authenticated;
grant execute on function public.redeem_code(text, text), public.my_mail(), public.log_step(text, text) to anon, authenticated;
grant execute on function public.admin_players() to authenticated;
create trigger game_codes_activity after insert or update of reward, note, max_uses, active, expires_at or delete on public.game_codes for each row execute function public.log_activity();
create trigger game_mail_activity after insert or delete on public.game_mail for each row execute function public.log_activity();
