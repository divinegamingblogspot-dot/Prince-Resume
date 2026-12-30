-- NOT APPLIED YET. For the "Deep" and "First Hello" updates of Aiko's Quest. Nothing is deleted.
-- 1. A hidden entry that lets the Boss Gauntlet save times on its weekly board (score = 3600 - seconds).
insert into public.games (slug, title, tagline, enabled, featured, coming_soon, sort, speed, max_score, config, category)
values ('aiko-gauntlet', 'Boss Gauntlet (Aiko''s Quest)', 'Weekly board inside Aiko''s Quest', true, false, false, 999, 1, 3600, '{}'::jsonb, '3d'),
       -- and the same for the Daily Challenge (a new board every midnight, Indian time)
       ('aiko-daily', 'Daily Challenge (Aiko''s Quest)', 'Daily board inside Aiko''s Quest', true, false, false, 999, 1, 3600, '{}'::jsonb, '3d')
on conflict (slug) do nothing;
insert into public.games (slug, title, tagline, enabled, featured, coming_soon, sort, speed, max_score, config, category)
values ('aiko-arena', 'Arena (Aiko''s Quest)', 'Weekly Arena board inside Aiko''s Quest', true, false, false, 999, 1, 999, '{}'::jsonb, '3d')
on conflict (slug) do nothing;
-- 2. The anonymous player counters accept chapters above 24 and the new activities.
create or replace function public.log_step(p_game text, p_step text) returns void language sql security definer set search_path to '' as $$
  insert into public.game_steps as t (game, step, n)
  select g.slug, p_step, 1 from public.games g where g.slug = p_game and g.enabled and p_step ~ '^(start|fell|ch([1-9]|[1-3][0-9]|4[0-5])|lv(5|10|20|30|50)|min(1|5|10|20|30|60)|(abyss|raid|arena|rush|daily|spar|domain|shop|wish|code|gauntlet|fish|cook|glide|camp|event|fest|coop|temple))$'
  on conflict (game, day, step) do update set n = t.n + 1 where t.n < 1000000
$$;
