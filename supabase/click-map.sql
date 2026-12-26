-- Click map + a repair of the headline test. Nothing is deleted from existing tables.
-- 1) a new table with totals only: page, phone or computer, which part of the page, where in it, how many times
create table if not exists public.site_clicks (
  day date not null default current_date,
  page text not null check (char_length(page) between 1 and 120),
  dev text not null check (dev in ('m', 'd')),
  el text not null check (char_length(el) between 1 and 220),
  x smallint not null check (x between 0 and 100),
  y smallint not null check (y between 0 and 100),
  n integer not null default 1,
  primary key (day, page, dev, el, x, y)
);
alter table public.site_clicks enable row level security;
revoke all on public.site_clicks from anon, authenticated;
grant select on public.site_clicks to authenticated;
drop policy if exists "admin reads clicks" on public.site_clicks;
create policy "admin reads clicks" on public.site_clicks for select to authenticated using (public.admin_can_any(array['analytics', 'clicks']));

-- 2) the only way for visitors to add to it. It works only while the click map is switched on in admin,
--    takes at most 4000 new rows a day and keeps 90 days
create or replace function public.log_click(p_page text, p_dev text, p_el text, p_x integer, p_y integer)
returns void language plpgsql security definer set search_path to '' as $$
begin
  if not coalesce((select (value ->> 'on')::boolean from public.site_settings where key = 'clickmap'), false) then return; end if;
  if p_page is null or p_page !~ '^/[A-Za-z0-9/_.-]{0,119}$' or p_dev is null or p_dev not in ('m', 'd') or p_el is null or p_el !~ '^[A-Za-z0-9#:()>_ -]{1,220}$'
     or p_x is null or p_y is null or p_x not between 0 and 100 or p_y not between 0 and 100 then return; end if;
  if (select count(*) from public.site_clicks where day = current_date) > 4000 then return; end if;
  insert into public.site_clicks as t (page, dev, el, x, y) values (p_page, p_dev, p_el, round(p_x / 10.0) * 10, round(p_y / 10.0) * 10)
  on conflict (day, page, dev, el, x, y) do update set n = t.n + 1 where t.n < 100000;
  if random() < 0.005 then delete from public.site_clicks where day < current_date - 90; end if;
end $$;
revoke all on function public.log_click(text, text, text, integer, integer) from public;
grant execute on function public.log_click(text, text, text, integer, integer) to anon, authenticated;

-- 3) the headline test could not count until now, because the table did not accept its four kinds
alter table public.site_events drop constraint if exists site_events_kind_check;
alter table public.site_events add constraint site_events_kind_check check (kind in ('whatsapp', 'call', 'email', 'form', 'download', 'tool', 'booking', 'github', 'seen-a', 'seen-b', 'click-a', 'click-b'));
