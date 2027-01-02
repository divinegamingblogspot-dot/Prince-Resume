-- Gali Monsters (games/gali-monsters): cloud saves for signed-in players, next to Aiko's Quest.
-- Not run on the live database yet (31 Dec 2026): run this file once in the Supabase SQL editor to switch on cloud saves.
-- Only the list of allowed games changes. Existing saves, rights and policies stay as they are.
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
values ('gali-monsters', 'Gali Monsters', 'Catch 256 monsters in an Indian gali, by day and by night.', true, false, false, 2, 1, 200000, '{}', '3d')
on conflict (slug) do nothing;
commit;
