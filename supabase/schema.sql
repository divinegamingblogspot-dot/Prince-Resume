-- marketerr: enquiry storage. Run once in Supabase > SQL Editor.
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name)  between 1 and 120),
  email       text not null check (char_length(email) between 5 and 200),
  service     text check (char_length(service) <= 200),
  timing      text check (char_length(timing)  <= 100),
  budget      text check (char_length(budget)  <= 100),
  message     text not null check (char_length(message) between 1 and 4000),
  source      text default 'start-a-project',
  status      text not null default 'new'
);

-- Row Level Security: visitors may ONLY insert. Nobody can read, change or delete via the public key.
alter table public.leads enable row level security;

drop policy if exists "public can submit enquiries" on public.leads;
create policy "public can submit enquiries"
  on public.leads for insert
  to anon
  with check (status = 'new');

-- You read the leads in Supabase > Table Editor (the dashboard uses the service role, which bypasses RLS).
