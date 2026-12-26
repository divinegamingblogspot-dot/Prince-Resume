-- Private storage for the sheet and Apps Script files (Admin > Sheet files). Owner only. Safe to run again.
insert into storage.buckets (id, name, public) values ('sheet-files', 'sheet-files', false) on conflict (id) do nothing;
drop policy if exists "owner manages sheet files" on storage.objects;
create policy "owner manages sheet files" on storage.objects for all to authenticated using (bucket_id = 'sheet-files' and public.is_owner()) with check (bucket_id = 'sheet-files' and public.is_owner());
