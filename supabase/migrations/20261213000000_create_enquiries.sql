create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  phone text check (phone is null or char_length(phone) <= 32),
  message text not null check (char_length(btrim(message)) between 1 and 5000),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;

grant insert (name, email, phone, message) on table public.enquiries to anon;

create policy "Allow anonymous enquiry submissions"
  on public.enquiries
  for insert
  to anon
  with check (true);
