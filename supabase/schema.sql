-- Schema for Maria Luiza Psicologia Portfolio
-- Run this in your Supabase SQL Editor

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 5 and 180),
  topic text not null default 'acolhimento' check (topic in ('acolhimento', 'projetos', 'estagios', 'outros')),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  created_at timestamptz not null default now()
);

-- Always enable Row Level Security on exposed tables
alter table public.contact_messages enable row level security;

-- Allow public visitors (anon) to submit contact messages
create policy "Allow public contact submissions"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

-- Only authenticated admin users can read contact messages
create policy "Allow authenticated users to read contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (true);
