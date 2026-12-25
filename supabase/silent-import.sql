-- NOT APPLIED YET. Leads that the owner imports in the admin panel should not send an alert email for every row.
-- Replaces one function; visitors' enquiries still send alerts. After running it, set SILENT = true in admin-tools.js.
create or replace function public.notify_new_lead() returns trigger language plpgsql security definer set search_path to 'public', 'extensions', 'net' as $$
begin
  if coalesce(auth.role(), '') = 'authenticated' and public.is_admin() then return new; end if;   -- an import by the owner sends no alerts
  perform net.http_post(url := 'https://rybdsoprmsxbbbytdhev.supabase.co/functions/v1/lead-alert', headers := '{"Content-Type":"application/json"}'::jsonb, body := jsonb_build_object('id', new.id));
  if exists (select 1 from public.push_subs) then
    perform net.http_post(url := 'https://rybdsoprmsxbbbytdhev.supabase.co/functions/v1/push-alert', headers := '{"Content-Type":"application/json"}'::jsonb, body := jsonb_build_object('id', new.id));
  end if;
  return new;
exception when others then
  return new; -- never block a visitor's enquiry because the alert failed
end $$;
