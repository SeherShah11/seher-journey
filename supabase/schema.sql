-- ====================================================================
-- Seher's Journey — Supabase Schema
-- Run this once in Supabase: Dashboard > SQL Editor > New query > Run
-- ====================================================================

-- One row per user holding their full tracker data (JSON blob).
create table if not exists user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Row level security: each user can only access their own row.
alter table user_data enable row level security;

drop policy if exists "own data select" on user_data;
create policy "own data select"
  on user_data for select
  using (auth.uid() = user_id);

drop policy if exists "own data insert" on user_data;
create policy "own data insert"
  on user_data for insert
  with check (auth.uid() = user_id);

drop policy if exists "own data update" on user_data;
create policy "own data update"
  on user_data for update
  using (auth.uid() = user_id);