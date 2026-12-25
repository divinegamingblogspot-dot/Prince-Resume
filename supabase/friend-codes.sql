-- Friend codes for Aiko's Quest: both players get a present through the game's own mailbox. Also teaches the anonymous counters the newer chapters.
-- Until this has run, the game simply does not show the friend code section.
create table if not exists public.game_invites (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code text not null unique check (code ~ '^[A-Z0-9]{7}$'),
  created_at timestamptz not null default now()
);
create table if not exists public.game_invite_uses (
  user_id uuid primary key references auth.users(id) on delete cascade,      -- the new player; one code each
  inviter uuid references auth.users(id) on delete set null,
  used_at timestamptz not null default now()
);
create index if not exists game_invite_uses_inviter on public.game_invite_uses (inviter);
alter table public.game_invites enable row level security;
alter table public.game_invite_uses enable row level security;
revoke all on public.game_invites, public.game_invite_uses from anon, authenticated;
drop policy if exists "games staff read invites" on public.game_invites;
create policy "games staff read invites" on public.game_invites for select to authenticated using ((select public.admin_can('games')));
drop policy if exists "games staff read invite uses" on public.game_invite_uses;
create policy "games staff read invite uses" on public.game_invite_uses for select to authenticated using ((select public.admin_can('games')));
grant select on public.game_invites, public.game_invite_uses to authenticated;

create or replace function public.my_invite() returns jsonb
language plpgsql security definer set search_path to '' as $$
declare uid uuid := auth.uid(); c text; i int; k text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea;
begin
  if uid is null then raise exception 'sign in first'; end if;
  select g.code into c from public.game_invites g where g.user_id = uid;
  while c is null loop
    b := extensions.gen_random_bytes(7); c := '';
    for i in 0..6 loop c := c || substr(k, 1 + get_byte(b, i) % 32, 1); end loop;
    begin insert into public.game_invites (user_id, code) values (uid, c);
    exception when unique_violation then select g.code into c from public.game_invites g where g.user_id = uid; end;
  end loop;
  return jsonb_build_object('code', c, 'count', (select count(*) from public.game_invite_uses u where u.inviter = uid),
    'used', exists (select 1 from public.game_invite_uses u where u.user_id = uid));
end $$;

create or replace function public.use_invite(p_code text) returns jsonb
language plpgsql security definer set search_path to '' as $$
declare uid uuid := auth.uid(); v_from uuid; born timestamptz; k text := upper(btrim(coalesce(p_code, ''))); v_ip text;
begin
  if uid is null then return jsonb_build_object('ok', false, 'why', 'signin'); end if;
  v_ip := md5(uid::text || '|invite');
  if (select count(*) from public.game_code_tries t where t.ip = v_ip and t.tried_at > now() - interval '10 minutes') >= 8 then
    return jsonb_build_object('ok', false, 'why', 'slow'); end if;
  insert into public.game_code_tries (ip) values (v_ip);
  if exists (select 1 from public.game_invite_uses u where u.user_id = uid) then return jsonb_build_object('ok', false, 'why', 'used'); end if;
  select g.user_id into v_from from public.game_invites g where g.code = k for update;
  if v_from is null then return jsonb_build_object('ok', false, 'why', 'none'); end if;
  if v_from = uid then return jsonb_build_object('ok', false, 'why', 'self'); end if;
  select a.created_at into born from auth.users a where a.id = uid;
  if born < now() - interval '14 days' then return jsonb_build_object('ok', false, 'why', 'old'); end if;
  -- the present is for somebody who really plays: the first chapter must be in the saved game
  if not exists (select 1 from public.game_saves s where s.user_id = uid and s.game = 'aikos-quest'
      and (case when jsonb_typeof(s.data -> 'quest') = 'number' then (s.data ->> 'quest')::numeric else 0 end) >= 1) then
    return jsonb_build_object('ok', false, 'why', 'play'); end if;
  if (select count(*) from public.game_invite_uses u where u.inviter = v_from) >= 20 then return jsonb_build_object('ok', false, 'why', 'full'); end if;
  insert into public.game_invite_uses (user_id, inviter) values (uid, v_from) on conflict do nothing;
  if not found then return jsonb_build_object('ok', false, 'why', 'used'); end if;
  insert into public.game_mail (user_id, title, body, reward) values
    (uid, 'Welcome to the island', 'A friend sent you, and we are glad they did. Here is something to start with.', '{"dust": 300}'),
    (v_from, 'Your friend has arrived', 'Somebody used your friend code and finished the first chapter. Thank you for bringing them.', '{"dust": 300}');
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.my_invite(), public.use_invite(text) from public, anon;
grant execute on function public.my_invite(), public.use_invite(text) to authenticated;

-- the anonymous counters: chapters 25 to 34, wishes, fishing, cooking, glide trials, camps, world events, festivals
create or replace function public.log_step(p_game text, p_step text) returns void
language sql security definer set search_path to '' as $$
  insert into public.game_steps as t (game, step, n)
  select g.slug, p_step, 1 from public.games g where g.slug = p_game and g.enabled and p_step ~ '^(start|fell|ch([1-9]|[12][0-9]|3[0-4])|lv(5|10|20|30|50)|min(1|5|10|20|30|60)|(abyss|raid|arena|rush|spar|domain|shop|wish|code|fish|cook|glide|camp|event|fest))$'
  on conflict (game, day, step) do update set n = t.n + 1 where t.n < 1000000
$$;
